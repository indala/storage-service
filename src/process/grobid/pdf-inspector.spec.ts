import { describe, expect, it } from '@jest/globals';
import { BadRequestException } from '@nestjs/common';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { detectManuscriptFormat, inspectPdfTextLayer } from './pdf-inspector';

describe('pdf-inspector', () => {
  it('validates magic bytes against file extension', () => {
    const pdfBytes = Buffer.from('%PDF-1.7\n...', 'ascii');
    const docxBytes = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]);

    expect(detectManuscriptFormat(pdfBytes, 'submissions/paper.pdf')).toBe(
      'pdf',
    );
    expect(detectManuscriptFormat(docxBytes, 'submissions/paper.docx')).toBe(
      'docx',
    );

    expect(() =>
      detectManuscriptFormat(docxBytes, 'submissions/fake.pdf'),
    ).toThrow(BadRequestException);
    expect(() =>
      detectManuscriptFormat(pdfBytes, 'submissions/fake.docx'),
    ).toThrow(BadRequestException);
    expect(() =>
      detectManuscriptFormat(pdfBytes, 'submissions/paper.txt'),
    ).toThrow(BadRequestException);
  });

  it('detects usable text layer in text-based PDFs', async () => {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const page = doc.addPage([595, 842]);
    page.drawText('References [1] Smith, 2024.', { x: 50, y: 750, font });
    const bytes = Buffer.from(await doc.save());

    const result = await inspectPdfTextLayer(bytes);
    expect(result.pageCount).toBe(1);
    expect(result.hasUsableText).toBe(true);
  });

  it('flags image-only/blank PDFs without fonts or text operators as scanned', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([595, 842]);
    const bytes = Buffer.from(await doc.save());

    const result = await inspectPdfTextLayer(bytes);
    expect(result.pageCount).toBe(1);
    expect(result.hasUsableText).toBe(false);
    expect(result.reason).toBe('SCANNED_PDF_NO_TEXT');
  });
});
