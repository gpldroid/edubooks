# EduBooks — Project handover

**Updated:** 2026-12-06  
**Repository:** https://github.com/gpldroid/edubooks  
**Website:** https://gpldroid.github.io/edubooks/  
**Public library:** https://gpldroid.github.io/edubooks/books/

## Product and publication model

EduBooks is a free, website-only digital library. Visitors can browse published educational books, read the complete PDF in the on-page PDF.js reader, use the page-listening controls where supported by their browser, and download the complete PDF. There are no accounts, paid products, checkout, subscriptions, payment buttons or external-store delivery. Gumroad and PayPal are not part of the current product.

The supported website and publication languages are English, French and Spanish. Each language edition is an independent publication, not an assumed machine translation of another edition.

## Published catalogue

The current catalogue contains three titles, each with English, French and Spanish editions:

| Title | EN | FR | ES |
|---|---:|---:|---:|
| Language Foundations | Published | Published | Published |
| Essential Vocabulary | Published | Published | Published |
| English Starter A1 | Published | Published | Published |

All nine editions are registered in `src/data/catalog.ts`. Their current website publication status must not be confused with completion of human editorial, language, pedagogical, rights or accessibility review. The review evidence for each edition is tracked separately in [the editorial review register](EDITORIAL-REVIEW-REGISTER.md).

## Production architecture

- Astro 5 static website.
- GitHub Pages project-site base path: `/edubooks/`; the Astro configuration also detects common root-hosted providers.
- The production workflow generates complete PDFs and separate sample PDFs from the authoritative manuscripts, runs technical checks and stages the public assets.
- `src/data/catalog.ts` is the catalogue source of truth and validates edition metadata, publication status and public PDF paths.
- Book detail pages are generated from the catalogue at `src/pages/books/[slug].astro`.
- `src/components/books/OnlinePdfReader.astro` provides the PDF.js canvas reader, with PDF.js and its matching worker pinned to the same CDN version.
- `src/scripts/pdf-speech.js` extracts text from the current PDF page and uses the browser's Speech Synthesis API. Voice availability and quality depend on the visitor's device and browser; scanned image-only pages cannot be read without OCR.
- `src/components/books/BookCard.astro` links the listening action to the book detail page and opens the reader. Audio does not start automatically.
- `src/pages/sitemap.xml.ts` builds absolute URLs from the configured Astro site origin and base path.
- `src/layouts/BaseLayout.astro` supplies shared language-aware document metadata, canonical URLs, alternate-language links and WebPage structured data.\n- `src/components/ui/ScrollControls.astro` provides the page scroll controls; its wrapper uses `role="group"` for its accessible label (fix merged in PR #66).

## Quality and release policy

Automated checks establish technical conditions only. They do not replace human review or prove legal rights, pedagogical quality, PDF/UA conformance or screen-reader usability.

Every new title and every language edition must receive its own review record. Do not treat approval of one language as approval of another. A published edition may remain available while an outstanding review is recorded, but do not claim a review or certification is complete without dated evidence.

Use these project controls:

- [Editorial review register](EDITORIAL-REVIEW-REGISTER.md) — one status row per edition, including future additions.
- [Reusable edition review record](templates/EDITION-REVIEW-RECORD.md) — duplicate for each edition and review cycle.
- [Editorial release checklist](EDITORIAL-RELEASE-CHECKLIST.md) — review requirements and release evidence.
- [Rights and licence register](RIGHTS-AND-LICENSE-REGISTER.md) — itemized permissions, sources and restrictions.
- [Current work register](REMAINING-WORK-REGISTER.md) — active project priorities.
- [Asset rights audit](editorial/asset-rights-audit-2026-11-22.md) — historical audit scope and findings; it is not a blanket clearance for later additions.

## Recent PageSpeed observation\n\nA publisher-run PageSpeed report most recently showed CLS 0.14. This is above the 0.10 'good' threshold. The source element responsible for the shift has not yet been established. Treat this as an open investigation, not as a confirmed image, font, toolbar or script defect. Use the PageSpeed 'Layout shifts' / affected-elements diagnostics and reproduce on the same URL and device profile before changing layout code. Track the work in [the current work register](REMAINING-WORK-REGISTER.md).\n\n## Source locations

- `content/books/` — authoritative language-edition manuscripts.
- `src/data/catalog.ts` — catalogue, language metadata and publication validation.
- `src/pages/` — public routes, book pages and sitemap.
- `src/components/books/` — book cards, PDF reader and book presentation.
- `src/scripts/pdf-speech.js` — browser-native page listening.
- `src/layouts/BaseLayout.astro` — shared page metadata and language selection.
- `.github/workflows/` and `.github/scripts/` — PDF production, validation and deployment.
- `public/covers/`, `public/previews/`, `public/books/` — public artwork and generated PDFs.

## Ongoing maintenance

1. Keep manuscript, catalogue metadata, cover, sample and full PDF aligned for every edition.
2. Complete and update the edition review record after every material content revision.
3. Reconcile every closed-answer exercise with its answer key.
4. Verify canonical URLs, hreflang alternates, sitemap URLs and public PDF links after deployment.
5. Preserve the free website-only distribution model unless the publisher explicitly changes it.
6. Keep secrets and private account information out of the repository.
