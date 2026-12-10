export interface ExtractedAuthor {
  fullName: string;
  firstName: string | null;
  middleName: string | null;
  lastName: string | null;
}

export interface ExtractedReference {
  sequenceNumber: number;
  rawText: string;
  title: string | null;
  authors: ExtractedAuthor[];
  year: number | null;
  journalOrConference: string | null;
  publisher: string | null;
  volume: string | null;
  issue: string | null;
  pages: string | null;
  doi: string | null;
  normalizedDoi: string | null;
  isbn: string | null;
  issn: string | null;
  url: string | null;
  sourceLocation: string | null;
  confidence: number;
  warnings: string[];
}

export type ExtractionEngineStatus =
  'completed' | 'completed_with_warnings' | 'scanned_no_text';

export interface ExtractReferencesResult {
  status: ExtractionEngineStatus;
  parserName: 'grobid' | 'regex';
  parserVersion: string | null;
  sourceFormat: 'docx' | 'pdf';
  usedCachedPdf: boolean;
  pageCount: number;
  warnings: string[];
  references: ExtractedReference[];
}
