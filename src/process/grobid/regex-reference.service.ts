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

interface LayoutTextItem {
  text: string;
  x: number;
  xEnd: number;
  y: number;
  fontSize: number;
  width: number;
}

interface BaselineRow {
  y: number;
  fontSize: number;
  items: LayoutTextItem[];
}

interface ExtractedPageLine extends PdfTextLine {
  y: number;
  pageHeight: number;
}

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

  private deduplicateOverlappingItems(
    items: LayoutTextItem[],
  ): LayoutTextItem[] {
    const result: LayoutTextItem[] = [];

    for (const item of items) {
      const normalizedText = item.text.trim();
      const yTolerance = Math.max(2, item.fontSize * 0.25);
      const xTolerance = Math.max(2, item.fontSize * 0.25);

      const isDuplicate = result.some((existing) => {
        if (existing.text.trim() !== normalizedText) return false;
        if (Math.abs(existing.y - item.y) > yTolerance) return false;
        if (Math.abs(existing.x - item.x) <= xTolerance) return true;

        const minWidth = Math.min(existing.width, item.width);
        if (minWidth <= 0) return false;
        const overlap =
          Math.min(existing.xEnd, item.xEnd) - Math.max(existing.x, item.x);
        return overlap / minWidth >= 0.75;
      });

      if (!isDuplicate) {
        result.push(item);
      }
    }

    return result;
  }

  private filterRunningHeadersAndFooters(
    lines: ExtractedPageLine[],
    pageCount: number,
  ): PdfTextLine[] {
    if (pageCount < 2) {
      return lines.map(({ pageNumber, text, gapBefore }) => ({
        pageNumber,
        text,
        gapBefore,
      }));
    }

    const marginLinePages = new Map<string, Set<number>>();
    const normalizeMarginKey = (text: string): string =>
      text.replace(/\d+/g, '#').replace(/\s+/g, ' ').trim().toLowerCase();

    const isMarginLine = (line: ExtractedPageLine): boolean => {
      if (line.pageHeight < 200) return false;
      const topBand = line.pageHeight * 0.12;
      const bottomBand = line.pageHeight * 0.12;
      return line.y >= line.pageHeight - topBand || line.y <= bottomBand;
    };

    for (const line of lines) {
      if (!isMarginLine(line)) continue;
      const key = normalizeMarginKey(line.text);
      if (!key) continue;
      const pages = marginLinePages.get(key) ?? new Set<number>();
      pages.add(line.pageNumber);
      marginLinePages.set(key, pages);
    }

    return lines
      .filter((line) => {
        if (!isMarginLine(line)) return true;
        const key = normalizeMarginKey(line.text);
        const pages = marginLinePages.get(key);
        return !(pages && pages.size >= 2);
      })
      .map(({ pageNumber, text, gapBefore }) => ({
        pageNumber,
        text,
        gapBefore,
      }));
  }

  private computeMedian(values: number[], fallback: number): number {
    if (values.length === 0) return fallback;
    const sorted = [...values].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)] ?? fallback;
  }

  private groupItemsIntoRows(items: LayoutTextItem[]): BaselineRow[] {
    const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
    const rows: BaselineRow[] = [];

    for (const item of sorted) {
      const existing = rows.find((row) => {
        const tolerance = Math.max(
          2.5,
          Math.min(row.fontSize, item.fontSize) * 0.45,
        );
        return Math.abs(row.y - item.y) <= tolerance;
      });
      if (existing) {
        existing.items.push(item);
      } else {
        rows.push({
          y: item.y,
          fontSize: item.fontSize,
          items: [item],
        });
      }
    }

    rows.sort((a, b) => b.y - a.y);
    for (const row of rows) {
      row.items.sort((a, b) => a.x - b.x);
    }
    return rows;
  }

  private collectCandidateSplits(
    rows: BaselineRow[],
    minGutterWidth: number,
  ): number[] {
    const rawCandidates: number[] = [];

    for (const row of rows) {
      for (let i = 0; i < row.items.length - 1; i += 1) {
        const current = row.items[i]!;
        const next = row.items[i + 1]!;
        const gap = next.x - current.xEnd;
        if (gap >= minGutterWidth) {
          rawCandidates.push((current.xEnd + next.x) / 2);
        }
      }
    }

    const intervals = rows
      .flatMap((row) => row.items)
      .map((item) => ({ start: item.x, end: item.xEnd }))
      .sort((a, b) => a.start - b.start || a.end - b.end);

    if (intervals.length > 0) {
      let mergedStart = intervals[0]!.start;
      let mergedEnd = intervals[0]!.end;
      for (let i = 1; i < intervals.length; i += 1) {
        const next = intervals[i]!;
        if (next.start - mergedEnd < minGutterWidth) {
          mergedEnd = Math.max(mergedEnd, next.end);
        } else {
          rawCandidates.push((mergedEnd + next.start) / 2);
          mergedStart = next.start;
          mergedEnd = next.end;
        }
      }
      void mergedStart;
    }

    rawCandidates.sort((a, b) => a - b);
    const deduped: number[] = [];
    for (const candidate of rawCandidates) {
      if (
        deduped.length === 0 ||
        candidate - deduped[deduped.length - 1]! > 2
      ) {
        deduped.push(candidate);
      }
    }
    return deduped;
  }

  private rowCrossesSplit(
    row: BaselineRow,
    splitX: number,
    minGutterWidth: number,
  ): boolean {
    for (const item of row.items) {
      if (item.x < splitX - 2 && item.xEnd > splitX + 2) {
        return true;
      }
    }
    for (let i = 0; i < row.items.length - 1; i += 1) {
      const current = row.items[i]!;
      const next = row.items[i + 1]!;
      if (
        current.xEnd <= splitX + 2 &&
        next.x >= splitX - 2 &&
        next.x - current.xEnd < minGutterWidth
      ) {
        return true;
      }
    }
    return false;
  }

  private findBestColumnSplit(
    rows: BaselineRow[],
    minGutterWidth: number,
  ): { splitX: number; crossingRowIndexes: Set<number> } | null {
    const candidates = this.collectCandidateSplits(rows, minGutterWidth);
    let best: {
      splitX: number;
      crossingRowIndexes: Set<number>;
      score: number;
    } | null = null;

    for (const splitX of candidates) {
      const crossingRowIndexes = new Set<number>();
      let leftRows = 0;
      let rightRows = 0;
      let bothSideRows = 0;
      let maxLeftEnd = Number.NEGATIVE_INFINITY;
      let minRightStart = Number.POSITIVE_INFINITY;

      for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
        const row = rows[rowIndex]!;
        if (this.rowCrossesSplit(row, splitX, minGutterWidth)) {
          crossingRowIndexes.add(rowIndex);
          continue;
        }
        let hasLeft = false;
        let hasRight = false;
        for (const item of row.items) {
          if ((item.x + item.xEnd) / 2 < splitX) {
            hasLeft = true;
            maxLeftEnd = Math.max(maxLeftEnd, item.xEnd);
          } else {
            hasRight = true;
            minRightStart = Math.min(minRightStart, item.x);
          }
        }
        if (hasLeft) leftRows += 1;
        if (hasRight) rightRows += 1;
        if (hasLeft && hasRight) bothSideRows += 1;
      }

      if (leftRows < 2 || rightRows < 2) {
        continue;
      }

      const gutterClearance =
        Number.isFinite(maxLeftEnd) && Number.isFinite(minRightStart)
          ? Math.max(0, minRightStart - maxLeftEnd)
          : 0;

      const primaryRows =
        bothSideRows >= 2 ? bothSideRows : Math.min(leftRows, rightRows);
      const score =
        primaryRows * 1000 +
        gutterClearance * 10 -
        crossingRowIndexes.size * 50;
      if (!best || score > best.score) {
        best = { splitX, crossingRowIndexes, score };
      }
    }

    if (!best) return null;
    return {
      splitX: best.splitX,
      crossingRowIndexes: best.crossingRowIndexes,
    };
  }

  private buildLinesFromRows(
    rows: BaselineRow[],
    pageNumber: number,
    pageHeight: number,
  ): ExtractedPageLine[] {
    const lines: ExtractedPageLine[] = [];
    let previousY: number | null = null;

    for (const row of rows) {
      let text = '';
      let prevItem: LayoutTextItem | null = null;

      for (const item of row.items) {
        if (!prevItem) {
          text = item.text;
        } else {
          const gap = item.x - prevItem.xEnd;
          const spaceThreshold =
            prevItem.width > 0
              ? Math.max(1, Math.min(prevItem.fontSize, item.fontSize) * 0.12)
              : 0;
          const needsSpace =
            !text.endsWith(' ') &&
            !item.text.startsWith(' ') &&
            (prevItem.width === 0 || gap > spaceThreshold);
          text += (needsSpace ? ' ' : '') + item.text;
        }
        prevItem = item;
      }

      const normalized = text.replace(/\s+/g, ' ').trim();
      if (!normalized) continue;

      const gapBefore = previousY === null ? 0 : Math.max(0, previousY - row.y);
      lines.push({
        pageNumber,
        text: normalized,
        gapBefore,
        y: row.y,
        pageHeight,
      });
      previousY = row.y;
    }

    return lines;
  }

  private extractRegionLines(
    rows: BaselineRow[],
    pageNumber: number,
    pageHeight: number,
    minGutterWidth: number,
  ): ExtractedPageLine[] {
    if (rows.length === 0) return [];

    const split = this.findBestColumnSplit(rows, minGutterWidth);
    if (!split) {
      return this.buildLinesFromRows(rows, pageNumber, pageHeight);
    }

    if (split.crossingRowIndexes.size === 0) {
      const leftItems: LayoutTextItem[] = [];
      const rightItems: LayoutTextItem[] = [];
      for (const row of rows) {
        for (const item of row.items) {
          if ((item.x + item.xEnd) / 2 < split.splitX) {
            leftItems.push(item);
          } else {
            rightItems.push(item);
          }
        }
      }
      const leftRows = this.groupItemsIntoRows(leftItems);
      const rightRows = this.groupItemsIntoRows(rightItems);
      return [
        ...this.extractRegionLines(
          leftRows,
          pageNumber,
          pageHeight,
          minGutterWidth,
        ),
        ...this.extractRegionLines(
          rightRows,
          pageNumber,
          pageHeight,
          minGutterWidth,
        ),
      ];
    }

    const lines: ExtractedPageLine[] = [];
    let band: BaselineRow[] = [];
    for (let i = 0; i < rows.length; i += 1) {
      if (split.crossingRowIndexes.has(i)) {
        if (band.length > 0) {
          lines.push(
            ...this.extractRegionLines(
              band,
              pageNumber,
              pageHeight,
              minGutterWidth,
            ),
          );
          band = [];
        }
        lines.push(
          ...this.buildLinesFromRows([rows[i]!], pageNumber, pageHeight),
        );
      } else {
        band.push(rows[i]!);
      }
    }
    if (band.length > 0) {
      lines.push(
        ...this.extractRegionLines(
          band,
          pageNumber,
          pageHeight,
          minGutterWidth,
        ),
      );
    }
    return lines;
  }

  private async extractPageLines(
    document: Awaited<ReturnType<typeof getDocument>['promise']>,
    pageNumber: number,
  ): Promise<ExtractedPageLine[]> {
    const page = await document.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 1 });
    const content = await page.getTextContent();
    const items = content.items.filter(
      (item): item is PositionedTextItem =>
        'str' in item &&
        typeof item.str === 'string' &&
        item.str.trim().length > 0 &&
        'transform' in item &&
        Array.isArray(item.transform),
    );

    const positioned: LayoutTextItem[] = items.map((item) => {
      const a = Number(item.transform[0] ?? 0);
      const b = Number(item.transform[1] ?? 0);
      const x = Number(item.transform[4] ?? 0);
      const y = Number(item.transform[5] ?? 0);
      const height =
        'height' in item && typeof item.height === 'number' ? item.height : 0;
      const fontSize = Math.hypot(a, b) || height || 10;
      const width =
        'width' in item && typeof item.width === 'number'
          ? Math.max(0, item.width)
          : 0;
      return {
        text: String(item.str),
        x,
        xEnd: x + width,
        y,
        fontSize,
        width,
      };
    });

    const deduped = this.deduplicateOverlappingItems(positioned);
    if (deduped.length === 0) return [];

    const rows = this.groupItemsIntoRows(deduped);
    const medianFontSize = this.computeMedian(
      deduped.map((item) => item.fontSize),
      10,
    );
    const minGutterWidth = Math.max(12, medianFontSize * 1.4);

    return this.extractRegionLines(
      rows,
      pageNumber,
      viewport.height,
      minGutterWidth,
    );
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
      const rawLines: ExtractedPageLine[] = [];
      for (
        let pageNumber = 1;
        pageNumber <= document.numPages;
        pageNumber += 1
      ) {
        rawLines.push(...(await this.extractPageLines(document, pageNumber)));
      }
      const lines = this.filterRunningHeadersAndFooters(
        rawLines,
        document.numPages,
      );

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
