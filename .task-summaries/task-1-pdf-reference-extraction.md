# Implementation Task 1: Harden PDF Reference Extraction (`storage-service`)

## 1. Initial Branch and Commit Verification

Verified before any edits:
- `Z:\projects\IJITEST Main\IJITEST`: branch `dev` tracking `origin/dev`, `HEAD` at `6f1fed06eda63ef1ab24e6e650aa2c16910d1036`, clean working tree. (Not modified.)
- `Z:\projects\IJITEST Main\storage-service`: branch `dev` tracking `origin/dev`, `HEAD` at `cce80efec76e37638f51cf43b36f8bd3fe9363af`, clean working tree.

## 2. Files Changed

- Modified: `src/process/grobid/regex-reference.service.ts`
- Modified: `src/process/grobid/regex-reference-parser.ts`
- Modified: `src/process/grobid/regex-reference.service.spec.ts`
- Modified: `src/process/grobid/regex-reference-parser.spec.ts`
- Added: `src/process/process.controller.spec.ts`
- Added: `.task-summaries/task-1-pdf-reference-extraction.md` (this report)

Note: Running `pnpm test` initially synced `node_modules` dependencies (including `pdfjs-dist@5.4.624`) against the existing lockfile; `package.json` and `pnpm-lock.yaml` were not modified.

## 3. Multi-Column Algorithm and Reading-Order Strategy

Replaced the fixed-tolerance page-wide Y-grouping in `RegexReferenceService.extractPageLines()` with a geometry-driven column and band segmentation pipeline:

1. **Item extraction (`LayoutTextItem`)**: Captures `x`, `xEnd = x + width`, `y`, `fontSize = Math.hypot(a, b) || height || 10`, and `width` for every non-empty text item on a page.
2. **Baseline row grouping (`groupItemsIntoRows`)**: Groups items using a font-size-adaptive Y-tolerance (`Math.max(2.5, Math.min(row.fontSize, item.fontSize) * 0.45)`) and sorts items left-to-right within each row.
3. **Gutter candidate discovery (`collectCandidateSplits`)**: Computes `minGutterWidth = Math.max(12, medianFontSize * 1.4)` and collects candidate `splitX` positions from both:
   - Intra-row horizontal gaps `next.x - current.xEnd >= minGutterWidth` (handles aligned-baseline columns).
   - Gaps between merged global X-intervals of all items in the region (handles vertically staggered columns).
4. **Best split selection (`findBestColumnSplit`)**: For each candidate `splitX`, identifies rows that cross `splitX` without a gutter (`rowCrossesSplit`) and counts `leftRows`, `rightRows`, and `bothSideRows` (rows with items on both sides separated by `>= minGutterWidth`), plus `gutterClearance = minRightStart - maxLeftEnd` across non-crossing rows. Requires `leftRows >= 2 && rightRows >= 2` and scores by `primaryRows * 1000 + gutterClearance * 10 - crossingRowIndexes.size * 50` (where `primaryRows` is `bothSideRows` when `>= 2`, else `Math.min(leftRows, rightRows)`). This avoids false splits on centered headings while preserving true column gutters.
5. **Recursive region & band extraction (`extractRegionLines`)**:
   - If no valid gutter exists, emits single-column lines (`buildLinesFromRows`) using font-size-aware horizontal spacing (`gap > Math.max(1, fontSize * 0.12)`).
   - If `crossingRowIndexes.size === 0`, partitions items into left (`center < splitX`) and right (`center >= splitX`) regions, re-groups each column independently, and reads left column top-to-bottom followed by right column top-to-bottom (supports 2+ columns recursively).
   - If `crossingRowIndexes.size > 0` (e.g., full-width headings or mixed single/multi-column bands on the same page), emits each crossing row in-order and recursively processes each contiguous non-crossing band between them.

## 4. Parser Heuristic Changes (`regex-reference-parser.ts`)

1. **De-hyphenation (`joinWrappedLines`)**:
   - Joins soft-hyphen line endings (`\u00ad` and `\u00ad-`) without spaces.
   - Strips trailing `-` and joins without space when a letter precedes `-` and a lowercase letter starts the next line (e.g., `docu-\nment` -> `document`).
   - Preserves legitimate hyphens in capitalized names/compounds and numeric ranges (e.g., `Jean-Luc`, `COVID-19`) without inserting spaces.
2. **Numbered-reference sequence validation (`detectNumberedMode`, `extractReferenceNumber`)**:
   - Requires at least 3 numbered lines (or 2 sequential `1, 2` entries in a `<= 4`-line section), starting number `<= 5`, and `>= 65%` ascending transitions (`1 <= diff <= 3`).
   - Prevents a single incidental `(1)` or `2.` in an unnumbered bibliography from switching into numbered mode.
3. **Author-year wrap protection (`endsSentenceOrCitation`, `likelyAuthorYearStart`)**:
   - Removed the forced split on `pageNumber !== firstPage && gapBefore === 0` so citations wrapping across page or column breaks remain intact.
   - Only splits on `likelyAuthorYearStart(line.text)` when the accumulated citation ends with sentence/citation-ending punctuation (`.`, `?`, `!`, `)`, or a DOI/URL) or when a paragraph gap (`gapBefore > paragraphGap && gapBefore > 2`) is present.
4. **End-matter cutoff (`isEndMatterCutoff`)**:
   - Added `Supplementary Material(s)` and `Appendices` patterns to `END_MATTER_HEADINGS`.
   - Only stops at an end-matter heading when `sectionLines.length > 0` and the preceding line ends a sentence or citation (`endsSentenceOrCitation(prevText)`), preventing premature cutoff when words like `Appendix` appear mid-citation.

## 5. Tests Added and Results

- `src/process/grobid/regex-reference-parser.spec.ts` (8 tests total, 4 new):
  - De-hyphenation of split words and soft hyphens while preserving `Jean-Luc`, `Multi-column`, `COVID-19`.
  - Single incidental numbered line `(1)` in an unnumbered bibliography.
  - Wrapped author-year citations across lines and page breaks (`gapBefore === 0`).
  - Incidental `Appendix` mid-citation vs `Supplementary Material` after bibliography ends.
- `src/process/grobid/regex-reference.service.spec.ts` (7 tests total, 5 new, using generated `pdf-lib` PDFs):
  - Oversized PDF rejection (`BadRequestException`).
  - Scanned PDF / no text layer (`scanned_no_text`).
  - Two-column PDF with a centered `References` heading, references in both columns on identical Y-coordinates, and hyphenated line wrap.
  - Mixed-layout multi-page PDF (Page 1 single-column body, Page 2 two-column author-year with wrapped author names, Page 3 single-column continuation + `Appendix A` cutoff) with verified `page:2` and `page:3` attribution.
- `src/process/process.controller.spec.ts` (2 tests):
  - `ExtractRegexReferencesQueryDto` validation (valid relative path + 64-hex SHA-256, path traversal rejection, invalid SHA-256 rejection).
  - `POST /process/extract-references-regex` routing exclusively to `RegexReferenceService` without calling `GrobidService`.

## 6. Commands Executed and Actual Outcomes

- Full Jest suite (`pnpm test -- --runInBand`): **14 passed, 14 total suites; 61 passed, 61 total tests** (ran prior to the final 1-line TypeScript mock annotation in `process.controller.spec.ts`).
- After the final edit to `src/process/process.controller.spec.ts`:
  - `pnpm exec tsc --noEmit`: **exited 0** (`TSC_EXIT=0`).
  - `pnpm test -- --runInBand src/process/process.controller.spec.ts`: **1 passed suite, 2 passed tests** (`JEST_CTRL_EXIT=0`).
  - `pnpm exec eslint src/process/process.controller.spec.ts` (and earlier on all 5 files): **exited 0** (`LINT_EXIT=0`).
  - `pnpm build` (`nest build`): **exited 0** (`BUILD_EXIT=0`).
  - `git diff --check`: **exited 0** (`DIFF_CHECK_EXIT=0`).

## 7. Known Limitations and Unresolved Cases

- **Inline compound words split at a hyphen**: If a hyphenated compound word like `state-of-the-art` wraps specifically at `state-of-the-\nart` (lowercase after hyphen), `joinWrappedLines` cannot distinguish a line-break hyphen from a compound hyphen without a dictionary, so it joins as `state-of-theart`.
- **Two-column bibliographies with fewer than 2 lines in one column**: `findBestColumnSplit` requires `leftRows >= 2 && rightRows >= 2` to avoid false-splitting single-column pages with right-aligned short tokens.
- **Unheaded bibliographies**: `parseRegexReferences` intentionally requires an explicit bibliography heading (`References`, `Bibliography`, `Works Cited`, `Literature Cited`) and returns `bibliography_heading_not_found` otherwise.
- **Scanned PDFs**: Returns `scanned_no_text`; OCR is intentionally not performed.

## 8. GROBID Security Recommendations for the Next Phase (Audit Only — Not Implemented)

Inspecting `src/process/grobid/grobid.service.ts` and `src/process/process.controller.ts` for the later publishing-only phase:

1. **Expected SHA-256 verification**: `GrobidService.extractReferencesFromStorage(inputPath, cachedPdfPath?)` currently accepts no `expectedSha256`. Add `expectedSha256` (and optional `expectedCachedPdfSha256`) to `ExtractReferencesQueryDto` and verify downloaded bytes before sending to GROBID.
2. **GROBID URL scheme and host validation**: `GROBID_URL` is read directly from config and interpolated into `fetch`. Validate at startup/call time that `GROBID_URL` is a valid `https:` (or explicitly allowlisted `http:` for local/private VPC) URL, disallowing unintended hosts or public demo endpoints unless explicitly approved.
3. **TEI response-size limit**: `callGrobidProcessReferences()` calls `await response.text()` without a byte limit. Enforce a bounded stream/byte limit (e.g., `GROBID_MAX_RESPONSE_BYTES`) before XML parsing.
4. **Timeout and error handling**: `AbortSignal.timeout(grobidTimeoutMs)` and `503`/non-OK/`TeiParseError` mapping are already solid; ensure `checkHealth()` also validates `GROBID_URL` and avoids leaking internal host details in error messages.
5. **Publishing-stage authorization boundary & data-handling approval**: Keep `POST /process/extract-references` strictly unreachable from review-stage IJITEST actions, require formal acceptance status in IJITEST, and gate remote GROBID calls on an explicit configuration/approval flag confirming the destination host is authorized for accepted-manuscript data handling.

## 9. Final `git status` and Diff Summary

```text
## dev...origin/dev
 M src/process/grobid/regex-reference-parser.spec.ts
 M src/process/grobid/regex-reference-parser.ts
 M src/process/grobid/regex-reference.service.spec.ts
 M src/process/grobid/regex-reference.service.ts
?? src/process/process.controller.spec.ts
?? .task-summaries/task-1-pdf-reference-extraction.md

 src/process/grobid/regex-reference-parser.spec.ts  | 148 +++++++++
 src/process/grobid/regex-reference-parser.ts       | 131 ++++++--
 src/process/grobid/regex-reference.service.spec.ts | 205 ++++++++++++
 src/process/grobid/regex-reference.service.ts      | 350 +++++++++++++++++++--
 4 files changed, 787 insertions(+), 47 deletions(-)
```
