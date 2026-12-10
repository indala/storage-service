import type { ExtractedReference } from './types';

export interface PdfTextLine {
  pageNumber: number;
  text: string;
  gapBefore: number;
}

export interface ParsedRegexReferences {
  references: ExtractedReference[];
  warnings: string[];
}

const BIBLIOGRAPHY_HEADINGS = [
  /^\s*(?:\d+(?:\.\d+)*\s+)?references(?:\s+and\s+notes)?\s*:?\s*$/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?bibliography\s*:?\s*$/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?works\s+cited\s*:?\s*$/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?literature\s+cited\s*:?\s*$/i,
];

const END_MATTER_HEADINGS = [
  /^\s*(?:\d+(?:\.\d+)*\s+)?acknowledg(?:e)?ments\s*:?\s*$/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?appendi(?:x|ces)(?:\s+[a-z0-9]+)?\s*:?\s*$/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?supplementary\s+materials?\s*:?\s*$/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?author\s+contributions\s*:?\s*$/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?funding\s*:?\s*$/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?conflict\s+of\s+interest(?:s)?\s*:?\s*$/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?data\s+availability\s*:?\s*$/i,
];

const INLINE_END_MATTER_HEADINGS = [
  /^\s*(?:\d+(?:\.\d+)*\s+)?funding\s+(?:declaration|statement|information|acknowledg(?:e)?ments?)\b/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?conflict(?:s)?\s+of\s+interest(?:s)?\s*(?:declaration|statement)?\s*[:.\-–—]/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?acknowledg(?:e)?ments?\s*[:.\-–—]\s+\S/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?author\s+contributions?\s*[:.\-–—]\s+\S/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?data\s+availability(?:\s+statement)?\s*[:.\-–—]\s+\S/i,
  /^\s*(?:\d+(?:\.\d+)*\s+)?ethics\s+(?:statement|approval)\s*[:.\-–—]\s+\S/i,
];

const NUMBERED_REFERENCE =
  /^\s*(?:\[\s*(\d{1,3})\s*\]\s*|\(?([1-9]\d{0,2})\)?[.)]\s+)(.+)$/;
const YEAR_PATTERN = /\b(18\d{2}|19\d{2}|20\d{2}|2100)(?:[a-z])?\b/;
const DOI_PATTERN =
  /\b(?:https?:\/\/(?:dx\.)?doi\.org\/|doi\s*:\s*)?(10\.\d{4,9}\/[-._;()/:A-Z0-9]+)\b/i;
const URL_PATTERN = /https?:\/\/[^\s<>()]+/i;

function isHeading(line: string, patterns: RegExp[]): boolean {
  return patterns.some((pattern) => pattern.test(line.trim()));
}

function joinWrappedLines(current: string, nextLine: string): string {
  const left = current.trimEnd();
  const right = nextLine.trimStart();
  if (!left) return right;
  if (!right) return left;

  // Soft hyphen (or soft-hyphen + hyphen) at line end always indicates a split word.
  if (left.endsWith('\u00ad-')) {
    return `${left.slice(0, -2)}${right}`;
  }
  if (left.endsWith('\u00ad')) {
    return `${left.slice(0, -1)}${right}`;
  }

  // Standard hyphenated line wrap: strip hyphen when a letter precedes '-' and lowercase starts the next line.
  // Preserve legitimate compound/named/numeric hyphens (e.g., "Jean-Luc", "COVID-19") without adding a space.
  if (/[\p{L}\p{N}]-$/u.test(left)) {
    if (/[\p{L}]-$/u.test(left) && /^[\p{Ll}]/u.test(right)) {
      return `${left.slice(0, -1)}${right}`;
    }
    return `${left}${right}`;
  }

  return `${left} ${right}`;
}

function normalizeReferenceText(value: string): string {
  return value
    .replace(/\u00ad/g, '')
    .replace(/[\u2010-\u2015]/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:])/g, '$1')
    .trim();
}

function endsSentenceOrCitation(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (/[.?!)]$/.test(trimmed)) return true;
  return /(?:10\.\d{4,9}\/\S+|https?:\/\/\S+)$/i.test(trimmed);
}

function likelyAuthorYearStart(value: string): boolean {
  const prefix = value.slice(0, 180);
  // Require Surname, Initial(s) or Surname, GivenName... or Initial. Surname... with a year or "et al."
  return /^[\p{Lu}][\p{L}\p{M}'’.-]{1,}(?:,\s*(?:[\p{Lu}]\.|[\p{Lu}][\p{L}\p{M}'’.-]{1,})|\s+(?:&|and)\s+[\p{Lu}][\p{L}\p{M}'’.-]{1,})[\s\S]*?(?:\b(?:18|19|20|21)\d{2}[a-z]?\b|\(\s*(?:18|19|20|21)\d{2}[a-z]?\s*\))/u.test(
    prefix,
  );
}

function extractReferenceNumber(
  lineText: string,
): { num: number; body: string } | null {
  const match = NUMBERED_REFERENCE.exec(lineText);
  if (!match) return null;
  const numStr = match[1] ?? match[2];
  const body = match[3] ?? '';
  if (!numStr || !body.trim()) return null;
  const num = Number(numStr);
  if (!Number.isInteger(num) || num <= 0) return null;
  return { num, body };
}

function detectNumberedMode(lines: PdfTextLine[]): boolean {
  const matches = lines
    .map((line) => extractReferenceNumber(line.text))
    .filter((m): m is { num: number; body: string } => m !== null);

  if (matches.length < 3) {
    // Allow 2-entry numbered bibliographies only when the section is tiny and starts 1, 2.
    return (
      matches.length === 2 &&
      lines.length <= 4 &&
      matches[0]!.num === 1 &&
      matches[1]!.num === 2
    );
  }

  if (matches[0]!.num > 5) {
    return false;
  }

  let ascendingTransitions = 0;
  for (let i = 1; i < matches.length; i += 1) {
    const diff = matches[i]!.num - matches[i - 1]!.num;
    if (diff >= 1 && diff <= 3) {
      ascendingTransitions += 1;
    }
  }

  return ascendingTransitions >= Math.ceil((matches.length - 1) * 0.65);
}

function isEndMatterCutoff(
  lineText: string,
  sectionLines: PdfTextLine[],
): boolean {
  if (sectionLines.length === 0) {
    return false;
  }
  if (isHeading(lineText, INLINE_END_MATTER_HEADINGS)) {
    return true;
  }
  if (!isHeading(lineText, END_MATTER_HEADINGS)) {
    return false;
  }
  const prevText = sectionLines[sectionLines.length - 1]!.text.trim();
  return endsSentenceOrCitation(prevText);
}

function buildReference(
  rawText: string,
  sequenceNumber: number,
  pageNumber: number,
): ExtractedReference | null {
  const normalized = normalizeReferenceText(rawText);
  if (normalized.length < 18 || normalized.length > 5000) return null;
  if (
    /^(references|bibliography|works cited|literature cited)$/i.test(normalized)
  )
    return null;

  const yearMatch = YEAR_PATTERN.exec(normalized);
  const doiMatch = DOI_PATTERN.exec(normalized);
  const doi = doiMatch?.[1]?.replace(/[.,;]+$/, '') ?? null;
  const urlMatch = URL_PATTERN.exec(normalized);
  const warnings = [
    'regex_candidate_requires_editor_verification',
    'title_not_reliably_identified',
    'authors_not_reliably_identified',
  ];
  if (!yearMatch) warnings.push('missing_year');
  if (!doi) warnings.push('missing_doi');

  return {
    sequenceNumber,
    rawText: normalized,
    title: null,
    authors: [],
    year: yearMatch?.[1] ? Number(yearMatch[1]) : null,
    journalOrConference: null,
    publisher: null,
    volume: null,
    issue: null,
    pages: null,
    doi,
    normalizedDoi: doi?.toLowerCase() ?? null,
    isbn: null,
    issn: null,
    url: urlMatch?.[0]?.replace(/[.,;]+$/, '') ?? null,
    sourceLocation: `page:${pageNumber}`,
    confidence: yearMatch ? (doi ? 0.55 : 0.45) : 0.3,
    warnings,
  };
}

/**
 * Finds a bibliography section and creates conservative raw-text candidates.
 * It intentionally does not claim bibliographic correctness or infer author/title fields.
 */
export function parseRegexReferences(
  lines: PdfTextLine[],
): ParsedRegexReferences {
  const headingIndexes = lines
    .map((line, index) =>
      isHeading(line.text, BIBLIOGRAPHY_HEADINGS) ? index : -1,
    )
    .filter((index) => index >= 0);

  if (headingIndexes.length === 0) {
    return {
      references: [],
      warnings: ['bibliography_heading_not_found'],
    };
  }

  // Bibliographies normally occur near the end; use the last explicit bibliography heading.
  const startIndex = headingIndexes[headingIndexes.length - 1]!;
  const sectionLines: PdfTextLine[] = [];
  for (let index = startIndex + 1; index < lines.length; index += 1) {
    const line = lines[index]!;
    if (isEndMatterCutoff(line.text, sectionLines)) break;
    if (/^\s*\d{1,4}\s*$/.test(line.text)) continue;
    if (line.text.trim()) sectionLines.push(line);
  }

  if (sectionLines.length === 0) {
    return { references: [], warnings: ['bibliography_section_empty'] };
  }

  const numbered = detectNumberedMode(sectionLines);
  const groups: Array<{ text: string; pageNumber: number }> = [];

  if (numbered) {
    for (const line of sectionLines) {
      const match = extractReferenceNumber(line.text);
      if (match) {
        groups.push({
          text: match.body,
          pageNumber: line.pageNumber,
        });
      } else if (groups.length > 0) {
        groups[groups.length - 1]!.text = joinWrappedLines(
          groups[groups.length - 1]!.text,
          line.text,
        );
      }
    }
  } else {
    const positiveGaps = sectionLines
      .map((line) => line.gapBefore)
      .filter((gap) => gap > 0);
    const sortedGaps = [...positiveGaps].sort((a, b) => a - b);
    const medianGap = sortedGaps.length
      ? sortedGaps[Math.floor(sortedGaps.length / 2)]!
      : 0;
    const paragraphGap =
      medianGap > 0 ? medianGap * 1.8 : Number.POSITIVE_INFINITY;

    for (const line of sectionLines) {
      const currentGroup = groups[groups.length - 1];
      const hasParagraphGap =
        line.gapBefore > paragraphGap && line.gapBefore > 2;
      const startsNew =
        !currentGroup ||
        hasParagraphGap ||
        (endsSentenceOrCitation(currentGroup.text) &&
          likelyAuthorYearStart(line.text));
      if (startsNew) {
        groups.push({ text: line.text, pageNumber: line.pageNumber });
      } else {
        currentGroup.text = joinWrappedLines(currentGroup.text, line.text);
      }
    }
  }

  const references = groups
    .map((group, index) =>
      buildReference(group.text, index + 1, group.pageNumber),
    )
    .filter((reference): reference is ExtractedReference => reference !== null)
    .map((reference, index) => ({ ...reference, sequenceNumber: index + 1 }));

  const warnings =
    references.length === 0
      ? ['no_reference_candidates_detected']
      : [
          'regex_extraction_is_heuristic',
          'all_candidates_require_editor_verification',
        ];

  return { references, warnings };
}
