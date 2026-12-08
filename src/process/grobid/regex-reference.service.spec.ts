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
});
