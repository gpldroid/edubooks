# EduBooks — Editorial review register

**Updated:** 2026-12-05  
**Scope:** Every title and every language edition in the catalogue, including future publications.  
**Source of truth:** This register tracks review state; the individual evidence belongs in a separate edition review record.

## How to use this register

1. Create one review record for every language edition by copying [the edition review record template](templates/EDITION-REVIEW-RECORD.md).
2. Give each edition a stable ID using `<book-slug>-<language>`, for example `language-foundations-en`.
3. Record the source manuscript commit or version. A new substantive revision starts a new review cycle; do not overwrite the previous evidence.
4. Update this table only when the corresponding record contains evidence for the status change.
5. Review English, French and Spanish independently. Approval of one edition never approves the other two.
6. Keep the public catalogue publication state separate from the review state. Existing public availability does not mean the human review is complete.
7. Do not record a reviewer name, approval date, rights clearance or accessibility result unless it was actually supplied and verified.

## Review status definitions

| Status | Meaning |
|---|---|
| Not started | No review evidence has been recorded for this cycle. |
| In progress | A reviewer has started; findings remain open. |
| Changes required | One or more blocking issues must be corrected and rechecked. |
| Awaiting verification | Corrections are recorded; a reviewer must verify them. |
| Approved | Required human reviews and evidence are complete for this edition and version. |
| Published | The approved edition is deployed and its public URLs have been verified. |
| Withdrawn | The edition is no longer offered; retain its history and reason. |

A review status of **Approved** is not an accessibility certification. State the exact checks performed and their limits.

## Current catalogue — nine editions

The catalogue currently lists nine published editions. The rows below deliberately show the human review as **Not started / evidence not recorded** until a completed, dated edition record is available. This does not change the existing website publication state.

| Edition ID | Title | Language | Website status | Human review status | Evidence record |
|---|---|---|---|---|---|
| `language-foundations-en` | Language Foundations | EN | Published | Not started / evidence not recorded | [Record](editorial/reviews/language-foundations-en.md) |
| `language-foundations-fr` | Language Foundations | FR | Published | Not started / evidence not recorded | [Record](editorial/reviews/language-foundations-fr.md) |
| `language-foundations-es` | Language Foundations | ES | Published | Not started / evidence not recorded | [Record](editorial/reviews/language-foundations-es.md) |
| `essential-vocabulary-en` | Essential Vocabulary | EN | Published | Not started / evidence not recorded | [Record](editorial/reviews/essential-vocabulary-en.md) |
| `essential-vocabulary-fr` | Essential Vocabulary | FR | Published | Not started / evidence not recorded | [Record](editorial/reviews/essential-vocabulary-fr.md) |
| `essential-vocabulary-es` | Essential Vocabulary | ES | Published | Not started / evidence not recorded | [Record](editorial/reviews/essential-vocabulary-es.md) |
| `english-starter-a1-en` | English Starter A1 | EN | Published | Not started / evidence not recorded | [Record](editorial/reviews/english-starter-a1-en.md) |
| `english-starter-a1-fr` | English Starter A1 | FR | Published | Not started / evidence not recorded | [Record](editorial/reviews/english-starter-a1-fr.md) |
| `english-starter-a1-es` | English Starter A1 | ES | Published | Not started / evidence not recorded | [Record](editorial/reviews/english-starter-a1-es.md) |

## Required review gates for every new or revised edition

- **Editorial and language:** qualified human review of accuracy, idiom, spelling, register, terminology, instructions and consistency.
- **Pedagogical:** learning outcomes, sequence, level claims, examples, exercise design, answer keys and assessment suitability.
- **Rights and attribution:** itemized evidence for text, quotations, illustrations, fonts, icons and other assets; record restrictions and attribution.
- **PDF and production:** metadata, language, text extraction, embedded fonts, pagination, links, bookmarks, page rendering, sample/full-PDF match and reproducible build evidence.
- **Accessibility:** semantic structure, reading order, contrast, meaningful alt text, keyboard and screen-reader checks, plus explicit limitations. Do not claim PDF/UA compliance without appropriate evidence.
- **Release and live verification:** catalogue metadata, public URLs, canonical and hreflang metadata, sitemap inclusion, and post-deployment smoke tests.

Critical errors, unresolved rights questions or material accessibility barriers must be resolved or explicitly escalated before a new edition is approved for publication. For an already published edition, record the issue, owner decision and any temporary restriction or corrective release.

## Future-edition intake

For each new title:
1. Add all planned language editions to `src/data/catalog.ts` only with accurate draft metadata.
2. Create a review record for each language edition before review begins.
3. Keep draft editions noindex and without public sample/download files.
4. Complete independent review and rights checks for each edition.
5. Generate and inspect the final PDF and sample; record source version, workflow run, filenames, page counts and SHA-256 checksums.
6. Obtain and record publisher authorization.
7. Change catalogue status to published only after the applicable release gates are met.
8. Verify the deployed page, sample, full PDF, language alternates and sitemap.

## Change history

- 2026-12-05 — Initial central register created for all nine currently published language editions and future titles.
