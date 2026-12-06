# EduBooks — Current work register

**Updated:** 2026-12-06  
**Publication model:** Free website-only educational library with an on-page PDF.js reader, page-listening controls where supported, and direct full-PDF downloads.

## Published collection

- [x] Language Foundations — EN / FR / ES.
- [x] Essential Vocabulary — EN / FR / ES.
- [x] English Starter A1 — EN / FR / ES.
- [x] Generate a complete PDF and a separate sample PDF for every published edition.
- [x] Register all nine editions in the Astro catalogue and provide edition-specific detail pages.
- [x] Provide the PDF.js canvas reader and separate complete-PDF downloads.
- [x] Provide a localized "Listen to book" entry point; playback remains user-initiated and depends on browser speech support.
- [x] Preserve free website-only access; no checkout, payment or external-store delivery.

## Website quality and discoverability

- [x] Build sitemap URLs from the configured Astro site origin and base path rather than a hard-coded production hostname.
- [x] Add edition-language-aware HTML lang, Open Graph locale, page titles/descriptions and WebPage structured data.
- [x] Pass localized title and description metadata from each book edition into the shared layout.
- [ ] Verify canonical URLs, hreflang alternates, sitemap URLs and all PDF paths on the deployed site for each supported host.
- [ ] Review search snippets and structured data after search-engine recrawl.

## Performance and accessibility follow-up

- [x] Fix the scroll-controls wrapper's accessible name by assigning `role="group"`; retain accessible names on the two scroll buttons (merged in PR #66).
- [ ] Investigate the latest reported PageSpeed CLS value of 0.14 (target: 0.10 or lower).
- [ ] Capture the affected elements and individual layout-shift contributions from PageSpeed diagnostics for the exact tested URL and device profile.
- [ ] Reproduce the shift locally or in a browser trace before selecting a fix; do not assume the cause is images, fonts, reader controls or delayed scripts without evidence.
- [ ] Re-run PageSpeed on the same URL/profile after the fix and record the resulting CLS and test date.
- [ ] Re-run accessibility checks after deployment and confirm the deployed scroll-controls markup includes `role="group"`.

## Documentation and rights governance

- [x] Reconcile the project handover with the current three-title, nine-edition catalogue and PDF.js reader.
- [x] Create a central editorial review register covering the nine current editions and future titles.
- [x] Add a reusable per-edition review record template and independent review gates for each language edition.
- [x] Separate current website publication state from human review, rights and accessibility status.
- [x] Scope historical rights confirmations to the exact six manuscripts/covers they covered; identify English Starter A1 as requiring separate evidence.
- [ ] Complete itemized rights/source checks for all published editions and assets.
- [ ] Capture exact PDF font package/version and licence evidence for each final build.
- [ ] Complete human editorial, language and pedagogical reviews and record evidence for every edition.
- [ ] Complete accessibility assessment and manual screen-reader checks for each edition and reader experience.
- [ ] Correct findings, regenerate affected PDFs/samples and update the edition records.

## Release validation

- [ ] Confirm all required GitHub Actions checks pass for the final pull-request head.
- [ ] Merge the approved change and verify the production deployment succeeds.
- [ ] Smoke-test the sitemap, canonical/alternate metadata, reader, page listening and complete PDF downloads on desktop and mobile.
- [ ] Record source commit, build run, output checksums and live URL verification for each release.

## Future titles and ongoing maintenance

- [ ] Create a separate review record for every language edition of each new title before editorial review begins.
- [ ] Add new catalogue entries as drafts first; keep draft pages noindex and without public preview/download files.
- [ ] Complete independent editorial, language, pedagogical, rights, PDF and accessibility gates for each edition.
- [ ] Reconcile every closed-answer exercise with its answer key after each content revision.
- [ ] Keep source manuscripts, catalogue metadata, covers, samples and full PDFs synchronized.
- [ ] Preserve the English, French and Spanish publication scope unless the publisher changes it.
