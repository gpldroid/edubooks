# Changelog

Notable project, reader, accessibility, documentation and publishing changes are recorded here. Dates refer to the merge or documentation update where known.

## 2026-12-06

### Accessibility
- Fixed the page scroll-controls accessibility semantics by adding `role="group"` to the wrapper that carries the accessible name `Page scrolling`.
- Preserved the existing scroll-to-top and scroll-to-bottom controls and their accessible names.
- Added a regression test for the semantic group. Merged in [PR #66](https://github.com/gpldroid/edubooks/pull/66).

### SEO and editorial governance
- Updated sitemap URL generation to use the configured Astro site origin and base path.
- Added language-aware document and social metadata for book editions.
- Added a central editorial review register for the nine current editions and reusable review records for future editions.
- Clarified that website publication does not mean human editorial, pedagogical, rights or accessibility review is complete.
- Clarified the scope of historical rights evidence. Merged in [PR #65](https://github.com/gpldroid/edubooks/pull/65).

### Performance follow-up
- A recent PageSpeed report supplied by the publisher showed CLS **0.14**. The Core Web Vitals “good” threshold is **0.10 or lower**.
- The layout-shift culprit has not yet been confirmed. Investigation remains open; no specific component is identified as the cause until PageSpeed's affected-element diagnostics or a local reproduction confirms it.

## 2026-11 and earlier

- Maintained a free, website-only digital library with English, French and Spanish editions.
- Added the PDF.js in-page canvas reader and browser-based page-listening controls using the browser's available speech synthesis voices.
- Maintained separate sample and complete PDF files for each published edition.
