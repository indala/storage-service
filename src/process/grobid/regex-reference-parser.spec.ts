import { describe, expect, it } from '@jest/globals';
import {
  parseRegexReferences,
  type PdfTextLine,
} from './regex-reference-parser';

describe('parseRegexReferences', () => {
  it('extracts numbered reference candidates and preserves page location', () => {
    const lines: PdfTextLine[] = [
      { pageNumber: 3, text: 'REFERENCES', gapBefore: 0 },
      {
        pageNumber: 3,
        text: '[1] Smith, J. (2020). A study of academic publishing. Journal of Tests, 4(2), 10-20. https://doi.org/10.1234/example',
        gapBefore: 18,
      },
      {
        pageNumber: 3,
        text: 'Additional continuation text for the first citation.',
        gapBefore: 12,
      },
      {
        pageNumber: 3,
        text: '[2] García, M. (2022). Investigación y tecnología. Revista Académica.',
        gapBefore: 20,
      },
    ];

    const result = parseRegexReferences(lines);

    expect(result.references).toHaveLength(2);
    expect(result.references[0]?.rawText).toContain(
      'Additional continuation text',
    );
    expect(result.references[0]?.year).toBe(2020);
    expect(result.references[0]?.normalizedDoi).toBe('10.1234/example');
    expect(result.references[0]?.sourceLocation).toBe('page:3');
    expect(result.references[1]?.rawText).toContain('Investigación');
    expect(result.warnings).toContain(
      'all_candidates_require_editor_verification',
    );
  });

  it('reports a missing bibliography heading rather than parsing body citations', () => {
    const result = parseRegexReferences([
      { pageNumber: 1, text: 'Introduction', gapBefore: 0 },
      {
        pageNumber: 1,
        text: 'Smith (2020) discussed this topic.',
        gapBefore: 12,
      },
    ]);

    expect(result.references).toHaveLength(0);
    expect(result.warnings).toContain('bibliography_heading_not_found');
  });

  it('detects author-year entry starts in unnumbered bibliographies', () => {
    const result = parseRegexReferences([
      { pageNumber: 5, text: 'Bibliography', gapBefore: 0 },
      {
        pageNumber: 5,
        text: 'Smith, J. (2019). First research title. Journal of Examples.',
        gapBefore: 20,
      },
      { pageNumber: 5, text: 'Vol. 2, pages 1-10.', gapBefore: 10 },
      {
        pageNumber: 5,
        text: 'García, M. (2021). Segundo estudio. Revista de Prueba.',
        gapBefore: 20,
      },
    ]);

    expect(result.references).toHaveLength(2);
    expect(result.references[0]?.rawText).toContain('Vol. 2');
    expect(result.references[1]?.year).toBe(2021);
  });

  it('stops before a following appendix section', () => {
    const result = parseRegexReferences([
      { pageNumber: 4, text: 'References', gapBefore: 0 },
      {
        pageNumber: 4,
        text: '[1] Smith, J. (2020). A valid reference title.',
        gapBefore: 15,
      },
      { pageNumber: 4, text: 'Appendix A', gapBefore: 25 },
      {
        pageNumber: 4,
        text: '[2] This is appendix text and must not be included.',
        gapBefore: 15,
      },
    ]);

    expect(result.references).toHaveLength(1);
  });
});
