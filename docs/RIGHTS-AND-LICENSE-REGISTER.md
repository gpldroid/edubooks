# EduBooks — Rights and licence register

**Updated:** 2026-12-05  
**Status:** Open control register. This document is not legal advice, a blanket licence or proof that every asset is cleared.

## Publication rule

Every edition and every accompanying asset must have a traceable rights/source decision. Technical build success, file presence, original-looking artwork or an owner statement about one group of assets does not automatically clear other material.

Use the [edition review record template](templates/EDITION-REVIEW-RECORD.md) to document rights checks for each language edition. Record asset-level evidence below or link to an itemized audit.

## Scope and historical owner confirmations

The 2026-11-22 audit covered the six manuscript editions and six current catalogue covers for Language Foundations and Essential Vocabulary. The owner confirmation recorded at that time applies only to the text/materials and the six named covers described in the historical records. It must not be silently extended to English Starter A1, future titles, third-party excerpts, fonts or other assets.

- Historical audit: [Asset rights audit — 2026-11-22](editorial/asset-rights-audit-2026-11-22.md).
- Six confirmed cover paths are listed in that audit.
- The audit expressly excluded legacy files under `public/images/gumroad-covers/`.
- Any separate permission or rights evidence for English Starter A1 must be recorded with its own source and date before being treated as cleared.

## Rights evidence required for every edition

| Material | Required evidence | Current control |
|---|---|---|
| Manuscript text | Author/rights-holder identity, ownership or licence evidence, third-party source review | Historical owner declaration exists for the six editions in the 2026-11-22 record; verify and record evidence separately for English Starter A1 and all future editions |
| Quotations, excerpts and examples | Exact source, permitted use, attribution and any word/territory/time limits | Review each occurrence; unresolved items remain open |
| Cover and illustrations | Creator, source/creation record, permission or licence, allowed website/PDF/promotional uses | Six covers for the first two titles have a scoped owner confirmation; do not extend it to other covers |
| Fonts | Package/provider, exact version, licence and PDF embedding permission | Capture the exact installed DejaVu package/version and archive its licence notice for each final build |
| Web fonts and SVG fallbacks | Whether font files are bundled or fetched at runtime; provider and licence | Recheck when assets or runtime imports change |
| Icons and interface artwork | Creator/source, licence or owner confirmation and attribution | Itemized review required |
| Generated PDFs and samples | Source manuscript commit, build workflow/run, filenames, page counts and SHA-256 checksums | Required for each release |
| Third-party data or branded examples | Source, terms, permitted use and attribution | Review per occurrence |

## Asset register

For each asset, record:
- Asset name and repository path.
- Edition(s) and output(s) where it appears.
- Creator or rights holder.
- Source URL or creation record.
- Licence, written permission or owner confirmation, including date and evidence location.
- Allowed uses: website, PDF embedding, preview, promotion or other.
- Required attribution.
- Restrictions, territory, duration and expiry.
- Reviewer, review date and decision.

## Current release restrictions

- Draft catalogue entries must remain noindex and must not expose public preview or download files.
- Do not mark an edition's rights gate complete until evidence for its text and all material assets has been recorded.
- Internal PDF review candidates must remain workflow artifacts and must not be copied into `public/`.
- Historical PDFs removed from the public directory are not approved for reuse.
- Do not add a repository-wide permissive `LICENSE` until the publisher confirms that every included file may be distributed under the selected licence.
- Legacy files in `public/images/gumroad-covers/` remain excluded unless separately cleared.
- Rights confirmation for one title or language edition does not automatically cover another title or language edition.

## Outstanding controls

1. Verify and document rights/source review for English Starter A1 in EN, FR and ES.
2. Complete itemized review of third-party text, quotations, examples, icons and visual elements across all nine published editions.
3. Capture the exact DejaVu font package/version and licence notice for each final PDF build.
4. Confirm whether any third-party font is fetched at runtime and record its licence or remove it.
5. Create a rights record for every new title and language edition before publication.

**Do not publish a blanket rights-cleared statement while any material asset or source remains unresolved.**
