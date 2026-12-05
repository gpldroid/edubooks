(() => {
  const SUPPORTED_LANGUAGES = new Set(['en', 'fr', 'es']);
  const COPY = {
    en: {
      title: 'Listen to this page', voice: 'Voice', speed: 'Speed', play: 'Play',
      pause: 'Pause', resume: 'Resume', stop: 'Stop', ready: 'Choose a voice, then press Play.',
      loadingVoices: 'Loading available voices…', defaultVoice: 'Browser default voice',
      unsupported: 'Audio reading is not supported by this browser.',
      extracting: 'Extracting text from the current page…',
      noText: 'No readable text was found on this page. It may contain only scanned images.',
      reading: 'Reading page', finished: 'Finished reading page', paused: 'Reading paused.',
      resumed: 'Reading resumed.', stopped: 'Reading stopped.',
      pageChanged: 'Page changed. Press Play to listen to the new page.',
      closed: 'Reader closed.', failed: 'Could not read this page. Check the PDF and try again.',
      playbackFailed: 'The browser could not play this page.'
    },
    fr: {
      title: 'Écouter cette page', voice: 'Voix', speed: 'Vitesse', play: 'Lire',
      pause: 'Pause', resume: 'Reprendre', stop: 'Arrêter', ready: 'Choisissez une voix, puis appuyez sur Lire.',
      loadingVoices: 'Chargement des voix disponibles…', defaultVoice: 'Voix par défaut du navigateur',
      unsupported: 'La lecture audio n’est pas prise en charge par ce navigateur.',
      extracting: 'Extraction du texte de la page…',
      noText: 'Aucun texte lisible sur cette page. Elle contient peut-être uniquement des images numérisées.',
      reading: 'Lecture de la page', finished: 'Lecture de la page terminée', paused: 'Lecture en pause.',
      resumed: 'Lecture reprise.', stopped: 'Lecture arrêtée.',
      pageChanged: 'Page modifiée. Appuyez sur Lire pour écouter la nouvelle page.',
      closed: 'Lecteur fermé.', failed: 'Impossible de lire cette page. Vérifiez le PDF et réessayez.',
      playbackFailed: 'Le navigateur n’a pas pu lire cette page.'
    },
    es: {
      title: 'Escuchar esta página', voice: 'Voz', speed: 'Velocidad', play: 'Reproducir',
      pause: 'Pausar', resume: 'Reanudar', stop: 'Detener', ready: 'Elige una voz y pulsa Reproducir.',
      loadingVoices: 'Cargando voces disponibles…', defaultVoice: 'Voz predeterminada del navegador',
      unsupported: 'Este navegador no admite la lectura de audio.',
      extracting: 'Extrayendo el texto de la página…',
      noText: 'No se encontró texto legible. Es posible que la página solo contenga imágenes escaneadas.',
      reading: 'Leyendo la página', finished: 'Lectura de la página finalizada', paused: 'Lectura en pausa.',
      resumed: 'Lectura reanudada.', stopped: 'Lectura detenida.',
      pageChanged: 'La página ha cambiado. Pulsa Reproducir para escuchar la nueva página.',
      closed: 'Lector cerrado.', failed: 'No se pudo leer esta página. Comprueba el PDF e inténtalo de nuevo.',
      playbackFailed: 'El navegador no pudo reproducir esta página.'
    }
  };

  document.querySelectorAll('.online-pdf-reader[data-pdf-url]').forEach((reader) => {
    if (reader.dataset.speechReady === 'true') return;

    const nav = reader.querySelector('.pdf-controls');
    if (!nav) return;
    reader.dataset.speechReady = 'true';

    const panel = document.createElement('section');
    panel.className = 'pdf-speech-controls';
    panel.setAttribute('aria-label', 'PDF page audio controls');
    panel.innerHTML = `
      <div class="pdf-speech-heading">
        <strong data-speech-title></strong>
        <span class="pdf-speech-status" role="status" aria-live="polite"></span>
      </div>
      <div class="pdf-speech-row">
        <label><span data-speech-voice-label></span>
          <select data-speech-voice aria-label="Voice and language"></select>
        </label>
        <label class="pdf-speech-rate"><span data-speech-speed-label></span>
          <input data-speech-rate type="range" min="0.6" max="2" step="0.1" value="1">
          <output data-speech-rate-label>1.0×</output>
        </label>
      </div>
      <div class="pdf-speech-actions">
        <button type="button" data-speech-play></button>
        <button type="button" data-speech-pause disabled></button>
        <button type="button" data-speech-resume disabled></button>
        <button type="button" data-speech-stop disabled></button>
      </div>`;
    nav.insertAdjacentElement('afterend', panel);

    const style = document.createElement('style');
    style.textContent = `
      .pdf-speech-controls{display:grid;gap:12px;padding:14px 16px;border-bottom:1px solid var(--eb-border,#e3e9e8);background:#fbfcfc;color:var(--eb-navy,#183452)}
      .pdf-speech-heading{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}
      .pdf-speech-heading strong{font-size:13px}
      .pdf-speech-status{color:var(--eb-muted,#586a7a);font-size:12px;line-height:1.5}
      .pdf-speech-row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px}
      .pdf-speech-row label{display:flex;align-items:center;gap:8px;color:#40576b;font-size:12px;font-weight:700}
      .pdf-speech-row select{max-width:100%;min-height:36px;padding:6px 9px;border:1px solid #d6e0e0;border-radius:8px;background:#fff;color:#183452;font:inherit}
      .pdf-speech-rate input{width:112px;accent-color:var(--eb-teal,#388b82)}
      .pdf-speech-rate output{min-width:34px;color:#183452;font-variant-numeric:tabular-nums}
      .pdf-speech-actions{display:flex;flex-wrap:wrap;gap:8px}
      .pdf-speech-actions button{min-height:36px;padding:7px 14px;border:1px solid #d6e0e0;border-radius:8px;background:#fff;color:#183452;font-size:12px;font-weight:800;cursor:pointer;transition:transform .16s ease,box-shadow .16s ease,background .16s ease}
      .pdf-speech-actions button:first-child{border-color:#183452;background:#183452;color:#fff;box-shadow:0 3px 0 #10263d}
      .pdf-speech-actions button:hover:not(:disabled){transform:translateY(-1px)}
      .pdf-speech-actions button:active:not(:disabled){transform:translateY(1px);box-shadow:none}
      .pdf-speech-actions button:disabled{opacity:.42;cursor:not-allowed}
      .pdf-speech-actions button:focus-visible,.pdf-speech-row select:focus-visible,.pdf-speech-rate input:focus-visible{outline:3px solid #388b82;outline-offset:2px}
      @media(max-width:600px){.pdf-speech-row{align-items:stretch;flex-direction:column;gap:10px}.pdf-speech-row label{flex-wrap:wrap}.pdf-speech-row label select{width:100%}.pdf-speech-rate input{flex:1;min-width:90px}}
      @media(prefers-reduced-motion:reduce){.pdf-speech-actions button{transition:none}}
    `;
    reader.append(style);

    const $ = (selector) => panel.querySelector(selector);
    const voiceSelect = $('[data-speech-voice]');
    const rateInput = $('[data-speech-rate]');
    const rateLabel = $('[data-speech-rate-label]');
    const status = $('.pdf-speech-status');
    const playButton = $('[data-speech-play]');
    const pauseButton = $('[data-speech-pause]');
    const resumeButton = $('[data-speech-resume]');
    const stopButton = $('[data-speech-stop]');
    const supported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    let pdfDocument = null;
    let loadingPdf = null;
    let voices = [];
    let generation = 0;
    let chunkIndex = 0;
    let chunks = [];
    let currentPage = 1;
    let activeUtterance = null;

    const getLanguage = () => {
      const language = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
      return SUPPORTED_LANGUAGES.has(language) ? language : 'en';
    };
    const t = (key) => COPY[getLanguage()][key] || COPY.en[key];
    const setStatus = (message) => { status.textContent = message; };
    const setButtons = (state) => {
      pauseButton.disabled = state !== 'speaking';
      resumeButton.disabled = state !== 'paused';
      stopButton.disabled = state === 'idle';
      playButton.disabled = !supported;
    };
    const renderLabels = () => {
      $('[data-speech-title]').textContent = t('title');
      $('[data-speech-voice-label]').textContent = t('voice');
      $('[data-speech-speed-label]').textContent = t('speed');
      playButton.textContent = t('play');
      pauseButton.textContent = t('pause');
      resumeButton.textContent = t('resume');
      stopButton.textContent = t('stop');
    };
    const stop = (message = t('stopped')) => {
      generation += 1;
      chunks = [];
      chunkIndex = 0;
      activeUtterance = null;
      if (supported) window.speechSynthesis.cancel();
      setButtons('idle');
      if (message) setStatus(message);
    };

    const refreshVoices = () => {
      if (!supported) return;
      const previousVoiceURI = voices[Number(voiceSelect.value)]?.voiceURI;
      const activeLanguage = getLanguage();
      voices = window.speechSynthesis.getVoices().filter((voice) => {
        const language = (voice.lang || '').toLowerCase().split('-')[0];
        return SUPPORTED_LANGUAGES.has(language);
      });
      voices.sort((a, b) => {
        const aMatch = a.lang.toLowerCase().startsWith(activeLanguage) ? 0 : 1;
        const bMatch = b.lang.toLowerCase().startsWith(activeLanguage) ? 0 : 1;
        return aMatch - bMatch || a.name.localeCompare(b.name);
      });
      voiceSelect.replaceChildren();
      if (!voices.length) {
        const option = document.createElement('option');
        option.value = '';
        option.textContent = t('defaultVoice');
        voiceSelect.append(option);
        return;
      }
      voices.forEach((voice, index) => {
        const option = document.createElement('option');
        option.value = String(index);
        option.textContent = voice.name + ' (' + voice.lang + ')' + (voice.default ? ' — default' : '');
        voiceSelect.append(option);
      });
      const preservedIndex = voices.findIndex((voice) => voice.voiceURI === previousVoiceURI);
      const preferredIndex = voices.findIndex((voice) => voice.lang.toLowerCase().startsWith(activeLanguage));
      voiceSelect.value = String(preservedIndex >= 0 ? preservedIndex : Math.max(0, preferredIndex));
    };

    const getDocument = async () => {
      if (pdfDocument) return pdfDocument;
      if (!loadingPdf) {
        loadingPdf = import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs')
          .then((pdfjs) => {
            pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
            return pdfjs.getDocument({ url: reader.dataset.pdfUrl }).promise;
          })
          .then((document) => {
            pdfDocument = document;
            return document;
          })
          .catch((error) => {
            loadingPdf = null;
            throw error;
          });
      }
      return loadingPdf;
    };

    const splitText = (text, limit = 220) => {
      const sentences = text.match(/[^.!?。！？]+[.!?。！？]?/g) || [text];
      const result = [];
      let buffer = '';
      const addWords = (sentence) => {
        const words = sentence.split(/\s+/);
        let part = '';
        words.forEach((word) => {
          if (part && (part + ' ' + word).length > limit) {
            result.push(part);
            part = word;
          } else {
            part = part ? part + ' ' + word : word;
          }
        });
        if (part) result.push(part);
      };
      sentences.forEach((sentence) => {
        const next = buffer ? buffer + ' ' + sentence.trim() : sentence.trim();
        if (next.length <= limit) buffer = next;
        else {
          if (buffer) result.push(buffer);
          buffer = '';
          if (sentence.length > limit) addWords(sentence.trim());
          else buffer = sentence.trim();
        }
      });
      if (buffer) result.push(buffer);
      return result.filter(Boolean);
    };

    const speakNextChunk = (runId) => {
      if (runId !== generation) return;
      if (chunkIndex >= chunks.length) {
        activeUtterance = null;
        setButtons('idle');
        setStatus(t('finished') + ' ' + currentPage + '.');
        return;
      }
      const utterance = new SpeechSynthesisUtterance(chunks[chunkIndex]);
      const voice = voices[Number(voiceSelect.value)];
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = getLanguage();
      }
      utterance.rate = Number(rateInput.value);
      utterance.onstart = () => {
        if (runId !== generation) return;
        setButtons('speaking');
        setStatus(t('reading') + ' ' + currentPage + '…');
      };
      utterance.onend = () => {
        if (runId !== generation) return;
        chunkIndex += 1;
        speakNextChunk(runId);
      };
      utterance.onerror = (event) => {
        if (runId !== generation || event.error === 'canceled' || event.error === 'interrupted') return;
        activeUtterance = null;
        setButtons('idle');
        setStatus(t('playbackFailed'));
      };
      activeUtterance = utterance;
      window.speechSynthesis.speak(utterance);
    };

    if (!supported) {
      voiceSelect.disabled = true;
      playButton.disabled = true;
      setStatus(t('unsupported'));
    } else {
      refreshVoices();
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
      window.setTimeout(refreshVoices, 400);
    }
    renderLabels();
    if (supported) setStatus(t('ready'));

    rateInput.addEventListener('input', () => {
      rateLabel.value = Number(rateInput.value).toFixed(1) + '×';
    });

    playButton.addEventListener('click', async () => {
      if (!supported) return;
      stop(null);
      const runId = generation;
      setStatus(t('extracting'));
      try {
        const document = await getDocument();
        if (runId !== generation) return;
        const pageInput = reader.querySelector('[data-pdf-page]');
        const pageNumber = Math.max(1, Math.min(document.numPages, Number(pageInput?.value) || 1));
        const page = await document.getPage(pageNumber);
        if (runId !== generation) return;
        const textContent = await page.getTextContent();
        if (runId !== generation) return;
        const text = textContent.items
          .map((item) => typeof item.str === 'string' ? item.str : '')
          .filter(Boolean)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
        if (!text) {
          setButtons('idle');
          setStatus(t('noText'));
          return;
        }
        currentPage = pageNumber;
        chunks = splitText(text);
        chunkIndex = 0;
        speakNextChunk(runId);
      } catch (error) {
        if (runId !== generation) return;
        console.error('EduBooks page text-to-speech error:', error);
        setButtons('idle');
        setStatus(t('failed'));
      }
    });

    pauseButton.addEventListener('click', () => {
      if (supported && window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        setButtons('paused');
        setStatus(t('paused'));
      }
    });
    resumeButton.addEventListener('click', () => {
      if (supported) {
        window.speechSynthesis.resume();
        setButtons('speaking');
        setStatus(t('resumed'));
      }
    });
    stopButton.addEventListener('click', () => stop());
    ['[data-pdf-first]', '[data-pdf-previous]', '[data-pdf-next]', '[data-pdf-last]', '[data-pdf-page]'].forEach((selector) => {
      const control = reader.querySelector(selector);
      control?.addEventListener('click', () => {
        if (activeUtterance || window.speechSynthesis?.speaking || status.textContent === t('extracting')) stop(t('pageChanged'));
      });
      control?.addEventListener('change', () => {
        if (activeUtterance || window.speechSynthesis?.speaking || status.textContent === t('extracting')) stop(t('pageChanged'));
      });
    });
    reader.querySelector('[data-reader-close]')?.addEventListener('click', () => stop(t('closed')));

    const languageObserver = new MutationObserver(() => {
      renderLabels();
      if (supported) refreshVoices();
    });
    languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  });
})();
