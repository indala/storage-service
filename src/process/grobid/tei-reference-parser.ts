import { XMLParser } from 'fast-xml-parser';
import type { ExtractedAuthor, ExtractedReference } from './types';

export class TeiParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TeiParseError';
  }
}

export interface ParsedTeiResult {
  parserVersion: string | null;
  references: ExtractedReference[];
}

type XmlNode = Record<string, unknown>;

const ARRAY_TAGS = new Set([
  'biblStruct',
  'author',
  'title',
  'idno',
  'biblScope',
  'ptr',
  'note',
  'forename',
  'application',
]);

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  textNodeName: '#text',
  trimValues: true,
  parseTagValue: false,
  parseAttributeValue: false,
  isArray: (tagName: string) => ARRAY_TAGS.has(tagName),
});

function asArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (value === undefined || value === null) return [];
  return [value as T];
}

function extractText(node: unknown): string | null {
  if (node === null || node === undefined) return null;
  if (typeof node === 'string' || typeof node === 'number') {
    const trimmed = String(node).replace(/\s+/g, ' ').trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  if (Array.isArray(node)) {
    const parts = node
      .map((item) => extractText(item))
      .filter((v): v is string => v !== null);
    return parts.length > 0 ? parts.join(' ').trim() : null;
  }
  if (typeof node === 'object') {
    const record = node as XmlNode;
    if ('#text' in record) {
      return extractText(record['#text']);
    }
    const childTexts: string[] = [];
    for (const [key, val] of Object.entries(record)) {
      if (key.startsWith('@_')) continue;
      const t = extractText(val);
      if (t) childTexts.push(t);
    }
    return childTexts.length > 0 ? childTexts.join(' ').trim() : null;
  }
  return null;
}

export function normalizeDoi(raw: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw
    .trim()
    .replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '')
    .replace(/^doi:\s*/i, '')
    .trim();
  return cleaned.length > 0 ? cleaned.toLowerCase() : null;
}

function parseAuthors(authorNodes: unknown): ExtractedAuthor[] {
  const result: ExtractedAuthor[] = [];

  for (const authorNode of asArray<XmlNode>(authorNodes)) {
    const persName = authorNode['persName'] as XmlNode | undefined;
    if (!persName) {
      const fallback = extractText(authorNode);
      if (fallback) {
        result.push({
          fullName: fallback,
          firstName: null,
          middleName: null,
          lastName: null,
        });
      }
      continue;
    }

    const forenames = asArray<XmlNode | string>(persName['forename']);
    let firstName: string | null = null;
    const middleParts: string[] = [];

    for (const fn of forenames) {
      const fnType =
        typeof fn === 'object'
          ? (fn['@_type'] as string | undefined)
          : undefined;
      const fnText = extractText(fn);
      if (!fnText) continue;
      if (fnType === 'middle') {
        middleParts.push(fnText);
      } else if (!firstName) {
        firstName = fnText;
      } else {
        middleParts.push(fnText);
      }
    }

    const lastName = extractText(persName['surname']);
    const middleName = middleParts.length > 0 ? middleParts.join(' ') : null;
    const fullNameParts = [firstName, middleName, lastName].filter(
      (p): p is string => Boolean(p),
    );
    const fullName =
      fullNameParts.length > 0
        ? fullNameParts.join(' ')
        : (extractText(persName) ?? '');

    if (fullName) {
      result.push({
        fullName,
        firstName,
        middleName,
        lastName,
      });
    }
  }

  return result;
}

function parseYear(imprint: XmlNode | undefined): number | null {
  if (!imprint) return null;
  const dateNode = imprint['date'] as XmlNode | string | undefined;
  if (!dateNode) return null;

  const candidates: string[] = [];
  if (typeof dateNode === 'object' && typeof dateNode['@_when'] === 'string') {
    candidates.push(dateNode['@_when']);
  }
  const dateText = extractText(dateNode);
  if (dateText) candidates.push(dateText);

  for (const candidate of candidates) {
    const match = /\b(1[89]\d{2}|20\d{2}|2100)\b/.exec(candidate);
    if (match?.[1]) {
      return Number(match[1]);
    }
  }
  return null;
}

function parseBiblScopes(imprint: XmlNode | undefined): {
  volume: string | null;
  issue: string | null;
  pages: string | null;
} {
  let volume: string | null = null;
  let issue: string | null = null;
  let pages: string | null = null;

  if (!imprint) return { volume, issue, pages };

  for (const scope of asArray<XmlNode>(imprint['biblScope'])) {
    const unit =
      typeof scope['@_unit'] === 'string' ? scope['@_unit'].toLowerCase() : '';
    if (unit === 'volume' && !volume) {
      volume = extractText(scope);
    } else if (unit === 'issue' && !issue) {
      issue = extractText(scope);
    } else if (unit === 'page' && !pages) {
      const from =
        typeof scope['@_from'] === 'string' ? scope['@_from'].trim() : '';
      const to = typeof scope['@_to'] === 'string' ? scope['@_to'].trim() : '';
      if (from && to && from !== to) {
        pages = `${from}-${to}`;
      } else if (from) {
        pages = from;
      } else {
        pages = extractText(scope);
      }
    }
  }

  return { volume, issue, pages };
}

function parseIdnos(nodes: unknown[]): {
  doi: string | null;
  isbn: string | null;
  issn: string | null;
  uri: string | null;
} {
  let doi: string | null = null;
  let isbn: string | null = null;
  let issn: string | null = null;
  let uri: string | null = null;

  for (const node of nodes) {
    for (const idno of asArray<XmlNode>(node)) {
      const type =
        typeof idno['@_type'] === 'string' ? idno['@_type'].toUpperCase() : '';
      const val = extractText(idno);
      if (!val) continue;
      if (type === 'DOI' && !doi) doi = val;
      else if (type === 'ISBN' && !isbn) isbn = val;
      else if ((type === 'ISSN' || type === 'EISSN') && !issn) issn = val;
      else if (type === 'URI' && !uri) uri = val;
    }
  }

  return { doi, isbn, issn, uri };
}

function computeConfidence(ref: {
  rawText: string;
  title: string | null;
  authors: ExtractedAuthor[];
  year: number | null;
  journalOrConference: string | null;
  doi: string | null;
}): { confidence: number; warnings: string[] } {
  const warnings: string[] = [];
  let score = 0.2; // Base score for a parsed biblStruct

  if (!ref.rawText) {
    warnings.push('missing_raw_text');
  } else {
    score += 0.15;
  }

  if (ref.title) {
    score += 0.25;
  } else {
    warnings.push('missing_title');
  }

  if (ref.authors.length > 0) {
    score += 0.15;
  } else {
    warnings.push('missing_authors');
  }

  if (ref.year !== null) {
    score += 0.1;
  } else {
    warnings.push('missing_year');
  }

  if (ref.journalOrConference) {
    score += 0.1;
  }

  if (ref.doi) {
    score += 0.05;
  }

  return {
    confidence: Math.min(1, Math.round(score * 100) / 100),
    warnings,
  };
}

/**
 * Parses GROBID `/api/processReferences` TEI XML into typed ExtractedReference records.
 */
export function parseGrobidTeiReferences(teiXml: string): ParsedTeiResult {
  if (!teiXml || !teiXml.trim()) {
    throw new TeiParseError('GROBID returned an empty response.');
  }

  let parsed: XmlNode;
  try {
    parsed = parser.parse(teiXml) as XmlNode;
  } catch {
    throw new TeiParseError('Failed to parse TEI XML returned by GROBID.');
  }

  const tei = parsed['TEI'] as XmlNode | undefined;
  if (!tei || typeof tei !== 'object') {
    throw new TeiParseError(
      'Response is not valid TEI XML (missing <TEI> root element).',
    );
  }

  let parserVersion: string | null = null;
  const teiHeader = tei['teiHeader'] as XmlNode | undefined;
  const encodingDesc = teiHeader?.['encodingDesc'] as XmlNode | undefined;
  const appInfo = encodingDesc?.['appInfo'] as XmlNode | undefined;
  const apps = asArray<XmlNode>(appInfo?.['application']);
  if (apps[0] && typeof apps[0]['@_version'] === 'string') {
    parserVersion = apps[0]['@_version'];
  }

  const textNode = tei['text'] as XmlNode | undefined;
  const bodyNode = textNode?.['body'] as XmlNode | undefined;
  const backNode = textNode?.['back'] as XmlNode | undefined;

  const listBibl =
    (bodyNode?.['listBibl'] as XmlNode | undefined) ??
    (backNode?.['div'] as XmlNode | undefined)?.['listBibl'] ??
    backNode?.['listBibl'];

  const biblStructs = asArray<XmlNode>(
    (listBibl as XmlNode | undefined)?.['biblStruct'],
  );

  const references: ExtractedReference[] = [];
  let seq = 1;

  for (const bibl of biblStructs) {
    const analytic = bibl['analytic'] as XmlNode | undefined;
    const monogr = bibl['monogr'] as XmlNode | undefined;
    const imprint = monogr?.['imprint'] as XmlNode | undefined;

    // Raw text from <note type="raw_reference">
    const notes = asArray<XmlNode>(bibl['note']);
    const rawNote = notes.find(
      (n) =>
        typeof n['@_type'] === 'string' &&
        n['@_type'].toLowerCase() === 'raw_reference',
    );
    const rawText = extractText(rawNote) ?? extractText(bibl) ?? '';

    // Titles
    const analyticTitles = asArray<XmlNode | string>(analytic?.['title']);
    const monogrTitles = asArray<XmlNode | string>(monogr?.['title']);

    const analyticTitle =
      extractText(
        analyticTitles.find(
          (t) => typeof t === 'object' && t['@_level'] === 'a',
        ) ?? analyticTitles[0],
      ) ?? null;

    const monogrTitle =
      extractText(
        monogrTitles.find(
          (t) => typeof t === 'object' && t['@_level'] === 'j',
        ) ?? monogrTitles[0],
      ) ?? null;

    const title = analyticTitle ?? monogrTitle;
    const journalOrConference =
      (analyticTitle ? monogrTitle : null) ??
      extractText(monogr?.['meeting']) ??
      null;

    // Authors (prefer analytic, fallback to monogr)
    const authors = parseAuthors(analytic?.['author'] ?? monogr?.['author']);
    const year = parseYear(imprint);
    const publisher = extractText(imprint?.['publisher']);
    const { volume, issue, pages } = parseBiblScopes(imprint);

    // Identifiers
    const { doi, isbn, issn, uri } = parseIdnos([
      bibl['idno'],
      analytic?.['idno'],
      monogr?.['idno'],
    ]);

    const ptrs = asArray<XmlNode>(bibl['ptr']);
    const monogrPtrs = asArray<XmlNode>(monogr?.['ptr']);
    const ptrTarget =
      (ptrs[0]?.['@_target'] as string | undefined) ??
      (monogrPtrs[0]?.['@_target'] as string | undefined) ??
      null;
    const url = ptrTarget ?? uri;

    const sourceLocation =
      typeof bibl['@_coords'] === 'string' ? bibl['@_coords'] : null;

    const { confidence, warnings } = computeConfidence({
      rawText,
      title,
      authors,
      year,
      journalOrConference,
      doi,
    });

    references.push({
      sequenceNumber: seq++,
      rawText,
      title,
      authors,
      year,
      journalOrConference,
      publisher,
      volume,
      issue,
      pages,
      doi,
      normalizedDoi: normalizeDoi(doi),
      isbn,
      issn,
      url,
      sourceLocation,
      confidence,
      warnings,
    });
  }

  return {
    parserVersion,
    references,
  };
}
