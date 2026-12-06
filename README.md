# EduBooks

**Learn. Practice. Grow.**

EduBooks is a free digital library of practical educational books and PDF workbooks. Visitors can explore each title, read the complete published PDF in an in-page PDF.js canvas reader, and download the complete PDF free of charge.

- **Website:** https://gpldroid.github.io/edubooks/
- **Library:** https://gpldroid.github.io/edubooks/books/
- **Repository:** https://github.com/gpldroid/edubooks
- **Publisher:** Imad Limrani
- **Languages:** English, French and Spanish
- **Distribution:** Free access through the EduBooks website only
- **Formats:** In-page PDF.js reader and complete PDF download

## Published collection

| Title | English | Français | Español |
|---|---|---|---|
| Language Foundations | [Book page](https://gpldroid.github.io/edubooks/books/language-foundations-en/) | [Book page](https://gpldroid.github.io/edubooks/books/language-foundations-fr/) | [Book page](https://gpldroid.github.io/edubooks/books/language-foundations-es/) |
| Essential Vocabulary | [Book page](https://gpldroid.github.io/edubooks/books/essential-vocabulary-en/) | [Book page](https://gpldroid.github.io/edubooks/books/essential-vocabulary-fr/) | [Book page](https://gpldroid.github.io/edubooks/books/essential-vocabulary-es/) |
| English Starter A1 | [Book page](https://gpldroid.github.io/edubooks/books/english-starter-a1-en/) | [Book page](https://gpldroid.github.io/edubooks/books/english-starter-a1-fr/) | [Book page](https://gpldroid.github.io/edubooks/books/english-starter-a1-es/) |

Each edition has its own book page, five-page PDF sample and complete downloadable PDF. All nine editions across three books are listed in the public library.

## Reader experience

1. Browse the [EduBooks library](https://gpldroid.github.io/edubooks/books/).
2. Choose a title and language edition.
3. The complete published PDF loads in the book page through PDF.js and is rendered to an HTML canvas; no iframe or browser-native PDF plugin is used.
4. Use the reader toolbar to move between pages, enter a page number, zoom in or out, and fit the page to the reader width. If PDF.js cannot load, use the direct PDF fallback link.
5. Select **Download PDF** to download the complete book.

The PDF files are generated into `public/books/` by the publishing workflow and served as static assets. The PDF.js module and matching worker are loaded from the same pinned CDN release; the document itself is fetched from the EduBooks static asset URL.

No account, subscription, checkout or payment is required. EduBooks does not distribute books through Gumroad or PayPal.

## Editorial and accessibility information

The nine PDFs are generated from the repository's authoritative English, French and Spanish manuscripts. Automated production checks cover PDF output, embedded fonts, extractable text, document structure and file checksums.

Human editorial review and accessibility assessment are handled separately. Technical PDF tagging is not, by itself, evidence of PDF/UA conformance or screen-reader usability. No human review or accessibility certification is claimed unless it is explicitly recorded by the publisher.

## Deployment configuration

The Astro configuration supports multiple static hosting platforms from the same source tree:

- **GitHub Pages:** the workflow explicitly sets `ASTRO_SITE=https://gpldroid.github.io` and `ASTRO_BASE_PATH=/edubooks`, preserving the project-site URL.
- **Vercel:** automatically detects `VERCEL_URL` or `VERCEL_PROJECT_PRODUCTION_URL` and uses the domain root (`/`).
- **Netlify:** uses its `URL` environment variable and the domain root.
- **Cloudflare Pages:** detects `CF_PAGES_URL` and uses the domain root.
- **Render:** detects `RENDER_EXTERNAL_URL` and uses the domain root.
- **Other hosts:** default to the domain root. Set `ASTRO_SITE` and, if needed, `ASTRO_BASE_PATH` as build environment variables for a custom domain or subpath.

Explicit `ASTRO_SITE` and `ASTRO_BASE_PATH` values take precedence over automatic detection. Vercel and other hosts still need to be connected to this GitHub repository and configured to run `npm run build` with `dist` as the output directory.

## Recent quality and maintenance notes

- **Accessibility:** the page scroll-controls wrapper now has `role="group"` so its `aria-label` is attached to a semantic group. The fix was merged in PR [#66](https://github.com/gpldroid/edubooks/pull/66).
- **SEO and editorial governance:** sitemap origin/base-path handling, localized edition metadata, and per-edition editorial review records were updated in PR [#65](https://github.com/gpldroid/edubooks/pull/65).
- **Core Web Vitals follow-up:** a recent PageSpeed run reported CLS **0.14**. This is in the “needs improvement” range; the target is **0.10 or lower**. The shifting element has not yet been identified, so no cause or fix is claimed. See the current work register for the investigation task.

## Project records

- [Changelog](CHANGELOG.md)

- [Project handover](docs/PROJECT-HANDOVER.md)
- [Website publishing model](docs/SITE-ONLY-PUBLISHING-MODEL.md)
- [Book library and PDF preview](docs/BOOK-LIBRARY-PREVIEW.md)
- [Editorial release checklist](docs/EDITORIAL-RELEASE-CHECKLIST.md)
- [Editorial review register — all current and future editions](docs/EDITORIAL-REVIEW-REGISTER.md)
- [Reusable per-edition review record template](docs/templates/EDITION-REVIEW-RECORD.md)
- [Rights and licence register](docs/RIGHTS-AND-LICENSE-REGISTER.md)
- [Current work register](docs/REMAINING-WORK-REGISTER.md)

## Repository overview

- `content/books/` — source manuscripts for all nine language editions
- `public/covers/` — public book-cover artwork
- `public/previews/` — generated sample PDFs
- `public/books/` — generated complete PDFs
- `src/data/catalog.ts` — book, language, category and PDF metadata
- `src/pages/` — public website pages
- `src/components/books/BookCard.astro` — library cards
- `src/components/books/BookPreview.astro` — book details and the PDF.js canvas reader
- `.github/workflows/` — automated PDF production, quality checks and GitHub Pages deployment

## Publishing principles

- Free website-only access; no sales or payment integrations.
- English, French and Spanish are the supported website and book languages.
- Each language edition is a complete, independent publication.
- Keep the source manuscripts and publication history intact.
- Do not claim human editorial approval, accessibility certification or formal CEFR certification without documented evidence.
- Keep secrets and private account information out of the repository.

© 2026 EduBooks · An independent educational publishing project by Imad Limrani.
