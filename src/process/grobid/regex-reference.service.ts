import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createHash } from 'crypto';
import type { TextItem } from 'pdfjs-dist/types/src/display/api';
import { Readable } from 'stream';
import { StorageService } from '../../storage/storage.service';
import { detectManuscriptFormat } from './pdf-inspector';
import {
  parseRegexReferences,
  type PdfTextLine,
} from './regex-reference-parser';
import type { ExtractReferencesResult } from './types';

type PositionedTextItem = TextItem & { transform: number[] };

@Injectable()
export class RegexReferenceService {
  private readonly maxFileBytes: number;

  constructor(
    private readonly configService: ConfigService,
    private readonly storageService: StorageService,
  ) {
    this.maxFileBytes =
      this.configService.get<number>('EXTRACTION_MAX_FILE_BYTES') ??
      50 * 1024 * 1024;
  }

  private async readStreamWithLimit(
    stream: Readable,
    maxBytes: number,
  ): Promise<Buffer> {
    const chunks: Buffer[] = [];
    let total = 0;
    for await (const chunk of stream) {
      const buffer = Buffer.isBuffer(chunk)
        ? chunk
        : Buffer.from(chunk as unknown as Uint8Array);
      total += buffer.length;
      if (total > maxBytes) {
        throw new BadRequestException(
          `Manuscript exceeds maximum extraction size (${maxBytes} bytes).`,
        );
      }
      chunks.push(buffer);
    }
    return Buffer.concat(chunks);
  }

  private async extractPageLines(
    document: Awaited<ReturnType<typeof getDocument>['promise']>,
    pageNumber: number,
  ): Promise<PdfTextLine[]> {
    const page = await document.getPage(pageNumber);
    const content = await page.getTextContent();
    const items = content.items.filter(
      (item): item is PositionedTextItem =>
        'str' in item &&
        typeof item.str === 'string' &&
        item.str.trim().length > 0 &&
        'transform' in item &&
        Array.isArray(item.transform),
    );

    const positioned: Array<{ text: string; x: number; y: number }> = items
      .map((item) => ({
        text: String(item.str),
        x: Number(item.transform[4] ?? 0),
        y: Number(item.transform[5] ?? 0),
      }))
      .sort((a, b) => b.y - a.y || a.x - b.x);

    const grouped: Array<{ y: number; items: typeof positioned }> = [];
    for (const item of positioned) {
      const existing = grouped.find((line) => Math.abs(line.y - item.y) <= 2.5);
      if (existing) {
        existing.items.push(item);
      } else {
        grouped.push({ y: item.y, items: [item] });
      }
    }

    grouped.sort((a, b) => b.y - a.y);
    return grouped
      .map((line, index) => ({
        pageNumber,
        text: line.items
          .sort((a, b) => a.x - b.x)
          .map((item) => item.text)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim(),
        gapBefore: index === 0 ? 0 : grouped[index - 1]!.y - line.y,
      }))
      .filter((line) => line.text.length > 0);
  }

  async extractReferencesFromStorage(
    inputPath: string,
    expectedSha256: string,
  ): Promise<ExtractReferencesResult> {
    const inputStream = await this.storageService.getFileStream(inputPath);
    const pdfBuffer = await this.readStreamWithLimit(
      inputStream,
      this.maxFileBytes,
    );
    const actualSha256 = createHash('sha256').update(pdfBuffer).digest('hex');
    if (actualSha256 !== expectedSha256.toLowerCase()) {
      throw new BadRequestException(
        'Reviewer PDF content changed after editorial blinding verification. Re-verify the PDF before extraction.',
      );
    }
    const sourceFormat = detectManuscriptFormat(pdfBuffer, inputPath);
    if (sourceFormat !== 'pdf') {
      throw new BadRequestException(
        'Review-stage regex extraction requires the verified reviewer PDF.',
      );
    }

    const loadingTask = getDocument({
      data: new Uint8Array(pdfBuffer),
      useSystemFonts: true,
      disableFontFace: true,
      verbosity: 0,
    });

    const document = await loadingTask.promise;
    try {
      const lines: PdfTextLine[] = [];
      for (
        let pageNumber = 1;
        pageNumber <= document.numPages;
        pageNumber += 1
      ) {
        lines.push(...(await this.extractPageLines(document, pageNumber)));
      }

      if (lines.length === 0) {
        return {
          status: 'scanned_no_text',
          parserName: 'regex',
          parserVersion: null,
          sourceFormat: 'pdf',
          usedCachedPdf: false,
          pageCount: document.numPages,
          warnings: [
            'PDF has no extractable text layer; OCR is not performed by this pipeline.',
          ],
          references: [],
        };
      }

      const parsed = parseRegexReferences(lines);
      const warnings = [...parsed.warnings];
      if (parsed.references.length === 0) {
        warnings.push(
          'No reference candidates were extracted. Editor should inspect the full reviewer PDF.',
        );
      }

      return {
        status: warnings.length > 0 ? 'completed_with_warnings' : 'completed',
        parserName: 'regex',
        parserVersion: null,
        sourceFormat: 'pdf',
        usedCachedPdf: false,
        pageCount: document.numPages,
        warnings,
        references: parsed.references,
      };
    } finally {
      await loadingTask.destroy();
    }
  }
}
