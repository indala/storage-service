import 'reflect-metadata';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import {
  BadGatewayException,
  BadRequestException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { createHash } from 'crypto';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { Readable } from 'stream';
import { GrobidService } from './grobid.service';

async function createTextPdfBuffer(): Promise<Buffer> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const page = doc.addPage([595, 842]);
  page.drawText('1. Author A. Paper Title. Journal 2024.', {
    x: 50,
    y: 750,
    font,
  });
  return Buffer.from(await doc.save());
}

async function createBlankPdfBuffer(): Promise<Buffer> {
  const doc = await PDFDocument.create();
  doc.addPage([595, 842]);
  return Buffer.from(await doc.save());
}

const VALID_TEI_XML = `<?xml version="1.0" encoding="UTF-8"?>
<TEI xmlns="http://www.tei-c.org/ns/1.0">
  <teiHeader><encodingDesc><appInfo><application version="0.8.1" /></appInfo></encodingDesc></teiHeader>
  <text><back><listBibl>
    <biblStruct>
      <analytic><title level="a">Paper Title</title></analytic>
      <monogr><title level="j">Journal</title><imprint><date when="2024" /></imprint></monogr>
      <note type="raw_reference">1. Author A. Paper Title. Journal 2024.</note>
    </biblStruct>
  </listBibl></back></text>
</TEI>`;

describe('GrobidService', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    jest.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  function createService(opts?: {
    files?: Record<string, Buffer>;
    convertedPdf?: Buffer;
    convertError?: Error;
    grobidUrl?: string;
    maxTeiResponseBytes?: number;
  }) {
    const files = opts?.files ?? {};
    const mockStorageService = {
      getFileStream: jest.fn((filePath: string) => {
        const buf = files[filePath];
        if (!buf) {
          return Promise.reject(new Error(`File not found: ${filePath}`));
        }
        return Promise.resolve(Readable.from(buf));
      }),
    };

    const mockProcessService = {
      convertDocxBufferToPdfBuffer: jest.fn(async () => {
        if (opts?.convertError) throw opts.convertError;
        return opts?.convertedPdf ?? (await createTextPdfBuffer());
      }),
    };

    const mockConfigService = {
      get: jest.fn((key: string) => {
        if (key === 'GROBID_URL') {
          return opts?.grobidUrl === undefined
            ? 'https://grobid.internal'
            : opts.grobidUrl;
        }
        if (key === 'GROBID_ALLOWED_HOSTS') {
          return 'grobid.internal';
        }
        if (key === 'GROBID_TIMEOUT_MS') return 5000;
        if (key === 'EXTRACTION_MAX_FILE_BYTES') return 10 * 1024 * 1024;
        if (key === 'GROBID_MAX_RESPONSE_BYTES')
          return opts?.maxTeiResponseBytes ?? 20 * 1024 * 1024;
        return undefined;
      }),
    };

    const service = new GrobidService(
      mockConfigService as never,
      mockStorageService as never,
      mockProcessService as never,
    );

    return { service, mockProcessService, mockStorageService };
  }

  function sha256(buffer: Buffer): string {
    return createHash('sha256').update(buffer).digest('hex');
  }

  it('rejects GROBID URLs that are not HTTPS allowlisted hosts', () => {
    expect(() =>
      createService({ grobidUrl: 'https://untrusted.example' }),
    ).toThrow(
      'GROBID_URL must use HTTPS and its hostname must be explicitly listed in GROBID_ALLOWED_HOSTS.',
    );
    expect(() =>
      createService({ grobidUrl: 'http://grobid.internal' }),
    ).toThrow(
      'GROBID_URL must use HTTPS and its hostname must be explicitly listed in GROBID_ALLOWED_HOSTS.',
    );
  });

  it('rejects a source whose bytes do not match the expected SHA-256 snapshot', async () => {
    const pdfBuf = await createTextPdfBuffer();
    const { service } = createService({
      files: { 'submissions/paper.pdf': pdfBuf },
    });
    const fetchSpy = jest.fn() as unknown as typeof fetch;
    globalThis.fetch = fetchSpy;

    await expect(
      service.extractReferencesFromStorage(
        'submissions/paper.pdf',
        '0'.repeat(64),
      ),
    ).rejects.toThrow(BadRequestException);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('extracts references from a text-based PDF', async () => {
    const pdfBuf = await createTextPdfBuffer();
    const { service, mockProcessService } = createService({
      files: { 'submissions/paper.pdf': pdfBuf },
    });

    globalThis.fetch = jest.fn(() =>
      Promise.resolve(new Response(VALID_TEI_XML, { status: 200 })),
    );

    const result = await service.extractReferencesFromStorage(
      'submissions/paper.pdf',
      sha256(pdfBuf),
    );

    expect(result.sourceFormat).toBe('pdf');
    expect(result.usedCachedPdf).toBe(false);
    expect(result.parserVersion).toBe('0.8.1');
    expect(result.references).toHaveLength(1);
    expect(
      mockProcessService.convertDocxBufferToPdfBuffer,
    ).not.toHaveBeenCalled();
  });

  it('reuses cachedPdfPath for DOCX without calling iLovePDF', async () => {
    const docxBuf = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]);
    const pdfBuf = await createTextPdfBuffer();
    const { service, mockProcessService } = createService({
      files: {
        'submissions/paper.docx': docxBuf,
        'submissions/paper.pdf': pdfBuf,
      },
    });

    globalThis.fetch = jest.fn(() =>
      Promise.resolve(new Response(VALID_TEI_XML, { status: 200 })),
    );

    const result = await service.extractReferencesFromStorage(
      'submissions/paper.docx',
      sha256(docxBuf),
      'submissions/paper.pdf',
      sha256(pdfBuf),
    );

    expect(result.sourceFormat).toBe('docx');
    expect(result.usedCachedPdf).toBe(true);
    expect(
      mockProcessService.convertDocxBufferToPdfBuffer,
    ).not.toHaveBeenCalled();
  });

  it('converts DOCX via ProcessService when no cachedPdfPath is provided', async () => {
    const docxBuf = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]);
    const { service, mockProcessService } = createService({
      files: { 'submissions/paper.docx': docxBuf },
    });

    globalThis.fetch = jest.fn(() =>
      Promise.resolve(new Response(VALID_TEI_XML, { status: 200 })),
    );

    const result = await service.extractReferencesFromStorage(
      'submissions/paper.docx',
      sha256(docxBuf),
    );

    expect(result.sourceFormat).toBe('docx');
    expect(result.usedCachedPdf).toBe(false);
    expect(
      mockProcessService.convertDocxBufferToPdfBuffer,
    ).toHaveBeenCalledTimes(1);
  });

  it('propagates DOCX conversion failures', async () => {
    const docxBuf = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]);
    const { service } = createService({
      files: { 'submissions/paper.docx': docxBuf },
      convertError: new BadRequestException('Failed to convert document.'),
    });

    await expect(
      service.extractReferencesFromStorage(
        'submissions/paper.docx',
        sha256(docxBuf),
      ),
    ).rejects.toThrow(BadRequestException);
  });

  it('reports scanned_no_text instead of empty references for scanned PDFs', async () => {
    const blankPdf = await createBlankPdfBuffer();
    const { service } = createService({
      files: { 'submissions/scanned.pdf': blankPdf },
    });

    const fetchSpy = jest.fn() as unknown as typeof fetch;
    globalThis.fetch = fetchSpy;

    const result = await service.extractReferencesFromStorage(
      'submissions/scanned.pdf',
      sha256(blankPdf),
    );

    expect(result.status).toBe('scanned_no_text');
    expect(result.references).toEqual([]);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('throws ServiceUnavailableException when GROBID times out or returns 503', async () => {
    const pdfBuf = await createTextPdfBuffer();
    const { service } = createService({
      files: { 'submissions/paper.pdf': pdfBuf },
    });

    globalThis.fetch = jest.fn(() => {
      const err = new Error('Timed out');
      err.name = 'TimeoutError';
      return Promise.reject(err);
    });

    await expect(
      service.extractReferencesFromStorage(
        'submissions/paper.pdf',
        sha256(pdfBuf),
      ),
    ).rejects.toThrow(ServiceUnavailableException);

    globalThis.fetch = jest.fn(() =>
      Promise.resolve(new Response('Busy', { status: 503 })),
    );

    await expect(
      service.extractReferencesFromStorage(
        'submissions/paper.pdf',
        sha256(pdfBuf),
      ),
    ).rejects.toThrow(ServiceUnavailableException);
  });

  it('rejects oversized GROBID TEI responses', async () => {
    const pdfBuf = await createTextPdfBuffer();
    const { service } = createService({
      files: { 'submissions/paper.pdf': pdfBuf },
      maxTeiResponseBytes: 32,
    });
    globalThis.fetch = jest.fn(() =>
      Promise.resolve(new Response('x'.repeat(64), { status: 200 })),
    );

    await expect(
      service.extractReferencesFromStorage(
        'submissions/paper.pdf',
        sha256(pdfBuf),
      ),
    ).rejects.toThrow(BadGatewayException);
  });

  it('throws BadGatewayException when GROBID returns invalid TEI XML', async () => {
    const pdfBuf = await createTextPdfBuffer();
    const { service } = createService({
      files: { 'submissions/paper.pdf': pdfBuf },
    });

    globalThis.fetch = jest.fn(() =>
      Promise.resolve(
        new Response('<invalid>not tei</invalid>', { status: 200 }),
      ),
    );

    await expect(
      service.extractReferencesFromStorage(
        'submissions/paper.pdf',
        sha256(pdfBuf),
      ),
    ).rejects.toThrow(BadGatewayException);
  });
});
