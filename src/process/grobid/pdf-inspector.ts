import { BadRequestException } from '@nestjs/common';
import {
  PDFDocument,
  PDFDict,
  PDFName,
  PDFRawStream,
  PDFStream,
} from 'pdf-lib';
import * as path from 'path';
import * as zlib from 'zlib';

const PDF_MAGIC = Buffer.from('%PDF-', 'ascii');
const ZIP_MAGIC = Buffer.from([0x50, 0x4b, 0x03, 0x04]);

export type ManuscriptFormat = 'pdf' | 'docx';

export interface PdfInspectionResult {
  pageCount: number;
  hasUsableText: boolean;
  reason?: string;
}

/**
 * Validates file extension and magic bytes so clients cannot disguise
 * arbitrary binaries as PDF or DOCX manuscripts.
 */
export function detectManuscriptFormat(
  buffer: Buffer,
  filePath: string,
): ManuscriptFormat {
  if (buffer.length < 5) {
    throw new BadRequestException('Manuscript file is empty or corrupted.');
  }

  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.pdf') {
    if (!buffer.subarray(0, 5).equals(PDF_MAGIC)) {
      throw new BadRequestException(
        'File extension is .pdf but content does not have a valid PDF header.',
      );
    }
    return 'pdf';
  }

  if (ext === '.docx') {
    if (!buffer.subarray(0, 4).equals(ZIP_MAGIC)) {
      throw new BadRequestException(
        'File extension is .docx but content does not have a valid DOCX/ZIP header.',
      );
    }
    return 'docx';
  }

  throw new BadRequestException(
    `Unsupported manuscript format "${ext || 'unknown'}". Only .docx and .pdf are supported.`,
  );
}

function decodePdfStreamBytes(stream: PDFStream): string {
  if (!(stream instanceof PDFRawStream)) {
    return '';
  }

  const rawBytes = stream.getContents();
  const filter = stream.dict.get(PDFName.of('Filter'));
  const isFlate =
    filter instanceof PDFName && filter.asString() === '/FlateDecode';

  try {
    const decoded = isFlate ? zlib.inflateSync(rawBytes) : rawBytes;
    return Buffer.from(decoded).toString('latin1');
  } catch {
    return Buffer.from(rawBytes).toString('latin1');
  }
}

function hasTextOperators(content: string): boolean {
  // Look for PDF text blocks (BT...ET) with text-showing operators (Tj, TJ, ', ")
  // and at least one alphanumeric character inside parentheses or hex string.
  if (!/\bBT\b/.test(content)) {
    return false;
  }
  return (
    /\((?:[^()\\]|\\.)*[A-Za-z0-9](?:[^()\\]|\\.)*\)\s*(?:Tj|'|")/.test(
      content,
    ) || /\[[^\]]*\([^)]*[A-Za-z0-9][^)]*\)[^\]]*\]\s*TJ/.test(content)
  );
}

/**
 * Inspects a PDF buffer to determine whether it contains a usable text layer
 * or is likely a scanned/image-only PDF requiring OCR.
 */
export async function inspectPdfTextLayer(
  pdfBuffer: Buffer,
): Promise<PdfInspectionResult> {
  let doc: PDFDocument;
  try {
    doc = await PDFDocument.load(pdfBuffer, { ignoreEncryption: true });
  } catch {
    throw new BadRequestException(
      'Unable to parse PDF structure. The file may be corrupted.',
    );
  }

  const pages = doc.getPages();
  const pageCount = pages.length;
  if (pageCount === 0) {
    throw new BadRequestException('PDF document contains zero pages.');
  }

  let hasFontResource = false;
  let hasTextOps = false;

  for (const page of pages) {
    const resources = page.node.Resources();
    if (resources instanceof PDFDict && resources.has(PDFName.of('Font'))) {
      hasFontResource = true;
    }

    const contents = page.node.Contents();
    if (contents instanceof PDFStream) {
      const decoded = decodePdfStreamBytes(contents);
      if (hasTextOperators(decoded)) {
        hasTextOps = true;
        break;
      }
    } else if (contents && 'asArray' in contents) {
      for (const ref of contents.asArray()) {
        const lookedUp = doc.context.lookup(ref);
        if (lookedUp instanceof PDFStream) {
          const decoded = decodePdfStreamBytes(lookedUp);
          if (hasTextOperators(decoded)) {
            hasTextOps = true;
            break;
          }
        }
      }
      if (hasTextOps) break;
    }
  }

  if (!hasFontResource && !hasTextOps) {
    return {
      pageCount,
      hasUsableText: false,
      reason: 'SCANNED_PDF_NO_TEXT',
    };
  }

  return {
    pageCount,
    hasUsableText: true,
  };
}
