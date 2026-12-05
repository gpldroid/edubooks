(() => {
  const readers = document.querySelectorAll('.online-pdf-reader[data-pdf-url]');
  if (!readers.length) return;

  readers.forEach((reader) => {
    if (reader.dataset.speechReady === 'true') return;
    reader.dataset.speechReady = 'true';

    const content = reader.querySelector('[data-reader-content]');
    const nav = reader.querySelector('.pdf-controls');
    if (!content || !nav) return;

    const panel = document.createElement('section');
    panel.className = 'pdf-speech-controls';
    panel.setAttribute('aria-label', 'Listen to this PDF page');
    panel.innerHTML = `
      <div class="pdf-speech-heading">
        <strong>Listen to this page</strong>
        <span class="pdf-speech-status" role="status" aria-live="polite">Choose a voice, then press Play.</span>
      </div>
      <div class="pdf-speech-row">
        <label>Voice / language <select data-speech-voice aria-label="Voice and language"><option value="">Loading available voices…</option></select></label>
        <label class="pdf-speech-rate">Speed <input data-speech-rate type="range" min="0.6" max="2" step="0.1" value="1"><output data-speech-rate-label>1.0×</output></label>
      </div>
      <div class="pdf-speech-actions">
        <button type="button" data-speech-play>Play</button>
        <button type="button" data-speech-pause disabled>Pause</button>
        <button type="button" data-speech-resume disabled>Resume</button>
        <button type="button" data-speech-stop disabled>Stop</button>
      </div>`;
    nav.insertAdjacentElement('afterend', panel);
    const style = document.createElement('style');
    style.textContent = `
      .pdf-speech-controls{display:grid;gap:12px;padding:14px 16px;border-bottom:1px solid #dce6e4;background:#fbfcfc;color:#183452}
      .pdf-speech-heading{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}
      .pdf-speech-heading strong{font-size:13px}
      .pdf-speech-status{color:#586a7a;font-size:12px;line-height:1.5}
      .pdf-speech-row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px}
      .pdf-speech-row label{display:flex;align-items:center;gap:8px;color:#40576b;font-size:12px;font-weight:700}
      .pdf-speech-row select{max-width:100%;min-height:34px;padding:5px 8px;border:1px solid #d6e0e0;border-radius:7px;background:#fff;color:#183452;font:inherit}
      .pdf-speech-rate input{width:110px;accent-color:#28776f}
      .pdf-speech-rate output{min-width:30px;color:#183452;font-variant-numeric:tabular-nums}
      .pdf-speech-actions{display:flex;flex-wrap:wrap;gap:7px}
      .pdf-speech-actions button{min-height:35px;padding:7px 13px;border:1px solid #d6e0e0;border-radius:7px;background:#fff;color:#183452;font-size:12px;font-weight:800;cursor:pointer}
      .pdf-speech-actions button:first-child{border-color:#183452;background:#183452;color:#fff}
      .pdf-speech-actions button:disabled{opacity:.4;cursor:not-allowed}
      .pdf-speech-actions button:focus-visible,.pdf-speech-row select:focus-visible,.pdf-speech-rate input:focus-visible{outline:3px solid #388b82;outline-offset:2px}
      @media(max-width:600px){.pdf-speech-row{align-items:flex-start;flex-direction:column;gap:9px}.pdf-speech-row label{flex-wrap:wrap}.pdf-speech-row select{width:100%}}
    `;
    reader.append(style);

    const voiceSelect = panel.querySelector('[data-speech-voice]');
    const rateInput = panel.querySelector('[data-speech-rate]');
    const rateLabel = panel.querySelector('[data-speech-rate-label]');
    const status = panel.querySelector('.pdf-speech-status');
    const playButton = panel.querySelector('[data-speech-play]');
    const pauseButton = panel.querySelector('[data-speech-pause]');
    const resumeButton = panel.querySelector('[data-speech-resume]');
    const stopButton = panel.querySelector('[data-speech-stop]');
    const supported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    let pdfDocument = null;
    let loadingPdf = null;
    let activeUtterance = null;
    let voices = [];

    const setStatus = (message) => { status.textContent = message; };
    const setButtons = (state) => {
      pauseButton.disabled = state !== 'speaking';
      resumeButton.disabled = state !== 'paused';
      stopButton.disabled = state === 'idle';
      playButton.disabled = !supported;
    };
    const stop = (message = 'Reading stopped.') => {
      if (supported) window.speechSynthesis.cancel();
      activeUtterance = null;
      setButtons('idle');
      if (message) setStatus(message);
    };

    const refreshVoices = () => {
      if (!supported) return;
      const previous = voiceSelect.value;
      voices = window.speechSynthesis.getVoices();
      voiceSelect.replaceChildren();
      if (!voices.length) {
        const option = document.createElement('option');
        option.value = '';
        option.textContent = 'Browser default voice';
        voiceSelect.append(option);
        return;
      }
      voices.forEach((voice, index) => {
        const option = document.createElement('option');
        option.value = String(index);
        option.textContent = voice.name + ' (' + voice.lang + ')' + (voice.default ? ' — default' : '');
        voiceSelect.append(option);
      });
      if (previous && Number(previous) < voices.length) voiceSelect.value = previous;
    };

    if (!supported) {
      voiceSelect.innerHTML = '<option>Speech synthesis is not supported in this browser</option>';
      playButton.disabled = true;
      setStatus('Audio reading is unavailable because this browser does not support speech synthesis.');
      setButtons('idle');
    } else {
      refreshVoices();
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
      // Some browsers populate voices asynchronously without firing voiceschanged.
      window.setTimeout(refreshVoices, 500);
    }

    rateInput.addEventListener('input', () => { rateLabel.value = Number(rateInput.value).toFixed(1) + '×'; });
    const getDocument = async () => {
      if (pdfDocument) return pdfDocument;
      if (!loadingPdf) {
        loadingPdf = import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs')
          .then((pdfjs) => {
            pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
            return pdfjs.getDocument({ url: reader.dataset.pdfUrl }).promise;
          })
          .then((document) => (pdfDocument = document));
      }
      return loadingPdf;
    };

    playButton.addEventListener('click', async () => {
      if (!supported) return;
      stop(null);
      setStatus('Extracting text from the current page…');
      try {
        const document = await getDocument();
        const pageNumber = Math.max(1, Math.min(document.numPages, Number(reader.querySelector('[data-pdf-page]')?.value) || 1));
        const page = await document.getPage(pageNumber);
        const textContent = await page.getTextContent();
        const text = textContent.items.map((item) => typeof item.str === 'string' ? item.str : '').filter(Boolean).join(' ').replace(/\\s+/g, ' ').trim();
        if (!text) {
          setStatus('No readable text was found on this page. It may contain only scanned images.');
          setButtons('idle');
          return;
        }
        const utterance = new SpeechSynthesisUtterance(text);
        const selectedVoice = voices[Number(voiceSelect.value)];
        if (selectedVoice) {
          utterance.voice = selectedVoice;
          utterance.lang = selectedVoice.lang;
        }
        utterance.rate = Number(rateInput.value);
        utterance.onstart = () => { setStatus('Reading page ' + pageNumber + '…'); setButtons('speaking'); };
        utterance.onend = () => { activeUtterance = null; setButtons('idle'); setStatus('Finished reading page ' + pageNumber + '.'); };
        utterance.onerror = (event) => { activeUtterance = null; setButtons('idle'); setStatus(event.error === 'canceled' ? 'Reading stopped.' : 'The browser could not play this page.'); };
        activeUtterance = utterance;
        window.speechSynthesis.speak(utterance);
      } catch (error) {
        console.error('EduBooks page text-to-speech error:', error);
        setStatus('Could not extract this page’s text. Check the PDF and try again.');
        setButtons('idle');
      }
    });
    pauseButton.addEventListener('click', () => {
      if (supported && window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        setButtons('paused');
        setStatus('Reading paused.');
      }
    });
    resumeButton.addEventListener('click', () => {
      if (supported) {
        window.speechSynthesis.resume();
        setButtons('speaking');
        setStatus('Reading resumed.');
      }
    });
    stopButton.addEventListener('click', () => stop());
    ['[data-pdf-first]', '[data-pdf-previous]', '[data-pdf-next]', '[data-pdf-last]', '[data-pdf-page]'].forEach((selector) => {
      reader.querySelector(selector)?.addEventListener('click', () => {
        if (activeUtterance || window.speechSynthesis?.speaking) stop('Page changed. Press Play to listen to the new page.');
      });
      reader.querySelector(selector)?.addEventListener('change', () => {
        if (activeUtterance || window.speechSynthesis?.speaking) stop('Page changed. Press Play to listen to the new page.');
      });
    });
    reader.querySelector('[data-reader-close]')?.addEventListener('click', () => stop('Reader closed.'));
  });
})();