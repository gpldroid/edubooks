# Book library and PDF.js reader

The EduBooks library is a static Astro catalogue. Each published book has a dedicated page with its description, cover, language selector, table of contents, an in-page PDF.js reader for the complete published PDF, and a separate complete-PDF download action.

## Reader journey

1. Open the [book library](https://gpldroid.github.io/edubooks/books/).
2. Search by title, language or learning topic.
3. Open a published book edition.
4. The complete PDF loads in the PDF.js reader on the same page.
5. Use the reader controls to navigate to the first, previous, next or last page, enter a page number, zoom in or out, or fit the page to the reader width.
6. Select **Download PDF** to download the complete book.

## PDF.js implementation

- Reader component: `src/components/books/OnlinePdfReader.astro`.
- Book detail integration: `src/components/books/BookPreview.astro`.
- The reader receives a static PDF URL through its `url` prop and exposes it as `data-pdf-url`.
- PDF.js renders the selected page into an HTML `canvas`; the viewer does not use an `iframe` or depend on the browser's native PDF plugin.
- PDF.js version `4.10.38` and its matching module worker are loaded from jsDelivr. The version is pinned so the main module and worker remain compatible.
- The document PDF remains a static asset generated into `public/books/`; GitHub Pages uses the `/edubooks/` base path, while root-hosted deployments reuse the canonical GitHub Pages PDF asset URL.
- The viewer sizes the page to the available reader width, caps device-pixel rendering for memory use, and rerenders on container resize.
- If the PDF.js module, worker or document cannot load, the reader displays an error state and a direct PDF link as a fallback.
- The complete-book download remains a separate route and is not replaced by the reader.

## Catalogue and assets

- Catalogue: `src/data/catalog.ts`
- Book cards: `src/components/books/BookCard.astro`
- Book detail and reader integration: `src/components/books/BookPreview.astro`
- PDF.js reader and controls: `src/components/books/OnlinePdfReader.astro`
- Detail route: `src/pages/books/[slug].astro`
- Complete-book download route: `src/pages/books/[slug]/download.astro`
- Covers: `public/covers/`
- Sample PDFs: `public/previews/`
- Complete PDFs: `public/books/`
- PDF generation workflow: `.github/scripts/build_all_pdfs.sh`

Each published edition must reference an existing cover, sample and complete PDF. Preview and full-download paths are separate and must respect the GitHub Pages `/edubooks` base path. The reader currently displays the complete published PDF, not the sample PDF.

## Regression coverage

The structural tests verify that the reader uses PDF.js and a canvas, exposes navigation and zoom controls, and contains no iframe. Playwright tests verify that a published PDF renders, page navigation advances the current page, zoom changes the scale, and the separate full-book download remains available.

Run the project checks with:

```sh
npm ci
npm run check
npm test
npm run build
npm run test:e2e
```

The Playwright suite requires its configured browser installation and server setup.

## Editorial and accessibility status

Production checks validate PDF generation and technical properties. Human editorial review and accessibility assessment are recorded separately by the publisher. A tagged PDF is not automatically PDF/UA conformant or screen-reader accessible.
