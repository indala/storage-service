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

  it('de-hyphenates split words and soft hyphens while preserving legitimate hyphens', () => {
    const result = parseRegexReferences([
      { pageNumber: 2, text: 'References', gapBefore: 0 },
      {
        pageNumber: 2,
        text: '[1] Jean-Luc Picard (2021). Multi-column docu-',
        gapBefore: 16,
      },
      {
        pageNumber: 2,
        text: 'ment analysis and micro\u00ad-',
        gapBefore: 12,
      },
      {
        pageNumber: 2,
        text: 'service design in COVID-',
        gapBefore: 12,
      },
      {
        pageNumber: 2,
        text: '19 studies.',
        gapBefore: 12,
      },
      {
        pageNumber: 2,
        text: '[2] Doe, J. (2022). Second entry. Journal of Tests.',
        gapBefore: 16,
      },
      {
        pageNumber: 2,
        text: '[3] Roe, R. (2023). Third entry. Journal of Tests.',
        gapBefore: 16,
      },
    ]);

    expect(result.references).toHaveLength(3);
    expect(result.references[0]?.rawText).toContain('Jean-Luc Picard');
    expect(result.references[0]?.rawText).toContain('Multi-column');
    expect(result.references[0]?.rawText).toContain('document analysis');
    expect(result.references[0]?.rawText).toContain('microservice design');
    expect(result.references[0]?.rawText).toContain('COVID-19');
  });

  it('does not switch to numbered mode for a single incidental numbered line in an unnumbered bibliography', () => {
    const result = parseRegexReferences([
      { pageNumber: 4, text: 'References', gapBefore: 0 },
      {
        pageNumber: 4,
        text: 'Brown, A. (2020). Study of citation formats in',
        gapBefore: 18,
      },
      {
        pageNumber: 4,
        text: '(1) academic journals and conferences.',
        gapBefore: 12,
      },
      {
        pageNumber: 4,
        text: 'Clark, B. (2021). Another unnumbered reference. Press.',
        gapBefore: 18,
      },
    ]);

    expect(result.references).toHaveLength(2);
    expect(result.references[0]?.rawText).toContain(
      '(1) academic journals and conferences.',
    );
    expect(result.references[1]?.rawText).toContain('Clark, B.');
  });

  it('keeps wrapped author-year citations intact when author names or titles wrap', () => {
    const result = parseRegexReferences([
      { pageNumber: 6, text: 'References', gapBefore: 0 },
      {
        pageNumber: 6,
        text: 'Alvarez, M., &',
        gapBefore: 18,
      },
      {
        pageNumber: 6,
        text: 'Fernandez, L. (2020). Deep Learning in',
        gapBefore: 12,
      },
      {
        pageNumber: 7,
        text: 'Medical Imaging 2020 Survey. IEEE Access.',
        gapBefore: 0,
      },
      {
        pageNumber: 7,
        text: 'Nguyen, T. (2022). Second wrapped citation. Nature.',
        gapBefore: 18,
      },
    ]);

    expect(result.references).toHaveLength(2);
    expect(result.references[0]?.rawText).toContain('Alvarez, M., &');
    expect(result.references[0]?.rawText).toContain(
      'Medical Imaging 2020 Survey',
    );
    expect(result.references[1]?.rawText).toContain('Nguyen, T.');
  });

  it('ignores incidental Appendix or Supplementary Material mid-citation but stops after bibliography ends', () => {
    const result = parseRegexReferences([
      { pageNumber: 5, text: 'References', gapBefore: 0 },
      {
        pageNumber: 5,
        text: '[1] Smith, J. (2020). Data tables available in the',
        gapBefore: 15,
      },
      {
        pageNumber: 5,
        text: 'Appendix',
        gapBefore: 12,
      },
      {
        pageNumber: 5,
        text: 'of the technical report.',
        gapBefore: 12,
      },
      {
        pageNumber: 5,
        text: '[2] Lee, K. (2021). Second reference title. Journal.',
        gapBefore: 15,
      },
      {
        pageNumber: 5,
        text: '[3] Patel, R. (2022). Third reference title. Journal.',
        gapBefore: 15,
      },
      { pageNumber: 5, text: 'Supplementary Material', gapBefore: 25 },
      {
        pageNumber: 5,
        text: '[4] Excluded supplementary entry after bibliography.',
        gapBefore: 15,
      },
    ]);

    expect(result.references).toHaveLength(3);
    expect(result.references[0]?.rawText).toContain(
      'Appendix of the technical report.',
    );
    expect(result.references.map((r) => r.rawText).join(' ')).not.toContain(
      'Excluded supplementary entry',
    );
  });

  it('splits bracketed numbers without trailing whitespace and stops at inline Funding Declaration', () => {
    const result = parseRegexReferences([
      { pageNumber: 6, text: 'References', gapBefore: 0 },
      {
        pageNumber: 6,
        text: '[1]K. K. Hyde, M. N. Novack (2019). Machine learning review. Review Journal, pp. 128-146, 2019',
        gapBefore: 12,
      },
      {
        pageNumber: 6,
        text: '[2]K. S. Omar, P. Mondal (2019). Autism prediction approach. ECCE, pp. 1-6, 2019',
        gapBefore: 12,
      },
      {
        pageNumber: 6,
        text: '[3]Alenizi AS, Al-Karawi KA. 2023. Internet of things adoption. Springer.',
        gapBefore: 12,
      },
      {
        pageNumber: 6,
        text: 'Funding Declaration The authors declare that no funds, grants, or other support were received.',
        gapBefore: 18,
      },
    ]);

    expect(result.references).toHaveLength(3);
    expect(result.references[0]?.rawText).toContain('K. K. Hyde');
    expect(result.references[1]?.rawText).toContain('K. S. Omar');
    expect(result.references[2]?.rawText).toContain('Alenizi AS');
    expect(result.references[2]?.rawText).not.toContain('Funding Declaration');
  });
});
