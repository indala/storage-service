import { describe, expect, it } from '@jest/globals';
import { createHash } from 'crypto';
import { Readable } from 'stream';
import { BadRequestException } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { StorageService } from '../../storage/storage.service';
import { RegexReferenceService } from './regex-reference.service';

async function makeReferencePdf(): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  page.drawText('References', { x: 60, y: 720, size: 14, font });
  page.drawText(
    '[1] Smith, J. (2020). A study of scholarly publishing. Journal of Tests. https://doi.org/10.1234/example',
    {
      x: 60,
      y: 690,
      size: 10,
      font,
    },
  );
  const bytes = await pdf.save();
  return Buffer.from(bytes);
}

describe('RegexReferenceService', () => {
  it('extracts references from the verified PDF bytes without using GROBID', async () => {
    const pdfBuffer = await makeReferencePdf();
    const storage = {
      getFileStream: () => Promise.resolve(Readable.from([pdfBuffer])),
    } as unknown as StorageService;
    const config = {
      get: () => 5 * 1024 * 1024,
    } as unknown as ConfigService;
    const service = new RegexReferenceService(config, storage);
    const hash = createHash('sha256').update(pdfBuffer).digest('hex');

    const result = await service.extractReferencesFromStorage(
      'submissions/reviewer.pdf',
      hash,
    );

    expect(result.parserName).toBe('regex');
    expect(result.sourceFormat).toBe('pdf');
    expect(result.pageCount).toBe(1);
    expect(result.references).toHaveLength(1);
    expect(result.references[0]?.rawText).toContain('scholarly publishing');
    expect(result.references[0]?.normalizedDoi).toBe('10.1234/example');
  });

  it('rejects content that no longer matches the verified SHA-256 snapshot', async () => {
    const pdfBuffer = await makeReferencePdf();
    const storage = {
      getFileStream: () => Promise.resolve(Readable.from([pdfBuffer])),
    } as unknown as StorageService;
    const config = {
      get: () => 5 * 1024 * 1024,
    } as unknown as ConfigService;
    const service = new RegexReferenceService(config, storage);

    await expect(
      service.extractReferencesFromStorage(
        'submissions/reviewer.pdf',
        '0'.repeat(64),
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rejects oversized PDFs exceeding maxFileBytes', async () => {
    const pdfBuffer = await makeReferencePdf();
    const storage = {
      getFileStream: () => Promise.resolve(Readable.from([pdfBuffer])),
    } as unknown as StorageService;
    const config = {
      get: () => 128,
    } as unknown as ConfigService;
    const service = new RegexReferenceService(config, storage);
    const hash = createHash('sha256').update(pdfBuffer).digest('hex');

    await expect(
      service.extractReferencesFromStorage('submissions/reviewer.pdf', hash),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('returns scanned_no_text for a PDF with no extractable text layer', async () => {
    const pdf = await PDFDocument.create();
    pdf.addPage([595, 842]);
    const pdfBuffer = Buffer.from(await pdf.save());
    const storage = {
      getFileStream: () => Promise.resolve(Readable.from([pdfBuffer])),
    } as unknown as StorageService;
    const config = {
      get: () => 5 * 1024 * 1024,
    } as unknown as ConfigService;
    const service = new RegexReferenceService(config, storage);
    const hash = createHash('sha256').update(pdfBuffer).digest('hex');

    const result = await service.extractReferencesFromStorage(
      'submissions/scanned.pdf',
      hash,
    );

    expect(result.status).toBe('scanned_no_text');
    expect(result.parserName).toBe('regex');
    expect(result.references).toHaveLength(0);
  });

  it('extracts two-column PDF references in column reading order without merging opposite columns', async () => {
    const pdf = await PDFDocument.create();
    const page = pdf.addPage([595, 842]);
    const font = await pdf.embedFont(StandardFonts.Helvetica);

    // Full-width heading spanning across the center gutter
    page.drawText('References', { x: 245, y: 760, size: 14, font });

    // Left column (x = 50..265)
    page.drawText('[1] Alpha, A. (2020). Left column first', {
      x: 50,
      y: 720,
      size: 10,
      font,
    });
    page.drawText('citation with hyphenated docu-', {
      x: 50,
      y: 705,
      size: 10,
      font,
    });
    page.drawText('ment processing. Journal One.', {
      x: 50,
      y: 690,
      size: 10,
      font,
    });
    page.drawText('[2] Beta, B. (2021). Second left entry.', {
      x: 50,
      y: 665,
      size: 10,
      font,
    });

    // Right column (x = 320..545) at exact same Y coordinates
    page.drawText('[3] Gamma, C. (2022). Right column', {
      x: 320,
      y: 720,
      size: 10,
      font,
    });
    page.drawText('citation must stay separate.', {
      x: 320,
      y: 705,
      size: 10,
      font,
    });
    page.drawText('[4] Delta, D. (2023). Fourth entry.', {
      x: 320,
      y: 665,
      size: 10,
      font,
    });

    const pdfBuffer = Buffer.from(await pdf.save());
    const storage = {
      getFileStream: () => Promise.resolve(Readable.from([pdfBuffer])),
    } as unknown as StorageService;
    const config = {
      get: () => 5 * 1024 * 1024,
    } as unknown as ConfigService;
    const service = new RegexReferenceService(config, storage);
    const hash = createHash('sha256').update(pdfBuffer).digest('hex');

    const result = await service.extractReferencesFromStorage(
      'submissions/two-column.pdf',
      hash,
    );

    expect(result.references).toHaveLength(4);
    expect(result.references[0]?.rawText).toContain(
      'Left column first citation with hyphenated document processing',
    );
    expect(result.references[0]?.rawText).not.toContain('Gamma');
    expect(result.references[1]?.rawText).toContain('Beta, B.');
    expect(result.references[2]?.rawText).toContain(
      'Gamma, C. (2022). Right column citation must stay separate.',
    );
    expect(result.references[3]?.rawText).toContain('Delta, D.');
  });

  it('handles different column layouts across pages and preserves page attribution', async () => {
    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);

    // Page 1: Single-column body
    const p1 = pdf.addPage([595, 842]);
    p1.drawText('1. Introduction', { x: 50, y: 760, size: 12, font });
    p1.drawText(
      'This single-column introduction discusses prior work by Smith (2020) in detail.',
      { x: 50, y: 735, size: 10, font },
    );

    // Page 2: Two-column author-year references with wrapped author names
    const p2 = pdf.addPage([595, 842]);
    p2.drawText('References', { x: 50, y: 760, size: 12, font });
    p2.drawText('Alvarez, M., &', { x: 50, y: 730, size: 10, font });
    p2.drawText('Fernandez, L. (2020). Wrapped author', {
      x: 50,
      y: 716,
      size: 10,
      font,
    });
    p2.drawText('study in two columns. Press.', {
      x: 50,
      y: 702,
      size: 10,
      font,
    });
    p2.drawText('Brown, K. (2021). Right column entry.', {
      x: 320,
      y: 730,
      size: 10,
      font,
    });
    p2.drawText('Journal of Layout Tests.', {
      x: 320,
      y: 716,
      size: 10,
      font,
    });

    // Page 3: Single-column continuation + Appendix cutoff
    const p3 = pdf.addPage([595, 842]);
    p3.drawText(
      'Clark, S. (2022). Single-column continuation on page three. Nature.',
      { x: 50, y: 750, size: 10, font },
    );
    p3.drawText('Appendix A', { x: 50, y: 710, size: 12, font });
    p3.drawText('Ignored appendix paragraph (2023).', {
      x: 50,
      y: 690,
      size: 10,
      font,
    });

    const pdfBuffer = Buffer.from(await pdf.save());
    const storage = {
      getFileStream: () => Promise.resolve(Readable.from([pdfBuffer])),
    } as unknown as StorageService;
    const config = {
      get: () => 5 * 1024 * 1024,
    } as unknown as ConfigService;
    const service = new RegexReferenceService(config, storage);
    const hash = createHash('sha256').update(pdfBuffer).digest('hex');

    const result = await service.extractReferencesFromStorage(
      'submissions/mixed-layout.pdf',
      hash,
    );

    expect(result.pageCount).toBe(3);
    expect(result.references).toHaveLength(3);
    expect(result.references[0]?.sourceLocation).toBe('page:2');
    expect(result.references[0]?.rawText).toContain(
      'Alvarez, M., & Fernandez, L.',
    );
    expect(result.references[1]?.sourceLocation).toBe('page:2');
    expect(result.references[1]?.rawText).toContain('Brown, K.');
    expect(result.references[2]?.sourceLocation).toBe('page:3');
    expect(result.references[2]?.rawText).toContain('Clark, S.');
    expect(result.references.map((r) => r.rawText).join(' ')).not.toContain(
      'Ignored appendix',
    );
  });

  it('deduplicates overlapping 0.1pt-shifted text items and strips repeated running headers/footers', async () => {
    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);

    const p1 = pdf.addPage([595, 842]);
    p1.drawText('Journal Header Text', { x: 50, y: 800, size: 9, font });
    p1.drawText('Introduction body text.', { x: 50, y: 700, size: 10, font });
    p1.drawText('119', { x: 540, y: 28, size: 9, font });

    const p2 = pdf.addPage([595, 842]);
    p2.drawText('Journal Header Text', { x: 50, y: 800, size: 9, font });
    p2.drawText('References', { x: 50, y: 740, size: 12, font });

    // Duplicate 0.1pt-shifted text items for reference [1]
    const ref1 = '[1] Thabtah F. 2019. Machine learning in autism.';
    p2.drawText(ref1, { x: 50, y: 710, size: 10, font });
    p2.drawText(ref1, { x: 50.1, y: 710, size: 10, font });

    p2.drawText('[2] Akter T. 2021. Early autism detection.', {
      x: 50,
      y: 685,
      size: 10,
      font,
    });
    p2.drawText('120', { x: 540, y: 28, size: 9, font });

    const pdfBuffer = Buffer.from(await pdf.save());
    const storage = {
      getFileStream: () => Promise.resolve(Readable.from([pdfBuffer])),
    } as unknown as StorageService;
    const config = {
      get: () => 5 * 1024 * 1024,
    } as unknown as ConfigService;
    const service = new RegexReferenceService(config, storage);
    const hash = createHash('sha256').update(pdfBuffer).digest('hex');

    const result = await service.extractReferencesFromStorage(
      'submissions/duplicated-layer.pdf',
      hash,
    );

    expect(result.references).toHaveLength(2);
    expect(result.references[0]?.rawText).toBe(
      'Thabtah F. 2019. Machine learning in autism.',
    );
    expect(result.references[1]?.rawText).toBe(
      'Akter T. 2021. Early autism detection.',
    );
  });
});
