import {
  BadGatewayException,
  BadRequestException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Readable } from 'stream';
import * as path from 'path';
import { StorageService } from '../../storage/storage.service';
import { ProcessService } from '../process.service';
import { detectManuscriptFormat, inspectPdfTextLayer } from './pdf-inspector';
import {
  parseGrobidTeiReferences,
  TeiParseError,
} from './tei-reference-parser';
import type { ExtractReferencesResult } from './types';

@Injectable()
export class GrobidService {
  private readonly grobidUrl: string | undefined;
  private readonly grobidTimeoutMs: number;
  private readonly maxFileBytes: number;

  constructor(
    private readonly configService: ConfigService,
    private readonly storageService: StorageService,
    private readonly processService: ProcessService,
  ) {
    this.grobidUrl = this.configService.get<string>('GROBID_URL');
    this.grobidTimeoutMs =
      this.configService.get<number>('GROBID_TIMEOUT_MS') ?? 90_000;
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
      const buf = Buffer.isBuffer(chunk)
        ? chunk
        : Buffer.from(chunk as Uint8Array);
      total += buf.length;
      if (total > maxBytes) {
        throw new BadRequestException(
          `Manuscript exceeds maximum extraction size (${maxBytes} bytes).`,
        );
      }
      chunks.push(buf);
    }

    return Buffer.concat(chunks);
  }

  /**
   * Checks private GROBID service readiness via /api/isalive.
   */
  async checkHealth(): Promise<{ configured: boolean; healthy: boolean }> {
    if (!this.grobidUrl) {
      return { configured: false, healthy: false };
    }

    try {
      const response = await fetch(`${this.grobidUrl}/api/isalive`, {
        method: 'GET',
        signal: AbortSignal.timeout(5_000),
      });
      return { configured: true, healthy: response.ok };
    } catch {
      return { configured: true, healthy: false };
    }
  }

  /**
   * Extracts structured references from a stored manuscript (.docx or .pdf).
   * If `cachedPdfPath` is provided for a .docx manuscript and is a valid PDF in storage,
   * it is reused instead of re-invoking iLovePDF.
   */
  async extractReferencesFromStorage(
    inputPath: string,
    cachedPdfPath?: string,
  ): Promise<ExtractReferencesResult> {
    if (!this.grobidUrl) {
      throw new ServiceUnavailableException(
        'Reference extraction service is not configured.',
      );
    }

    const inputStream = await this.storageService.getFileStream(inputPath);
    const inputBuffer = await this.readStreamWithLimit(
      inputStream,
      this.maxFileBytes,
    );
    const sourceFormat = detectManuscriptFormat(inputBuffer, inputPath);

    let pdfBuffer: Buffer;
    let usedCachedPdf = false;

    if (sourceFormat === 'pdf') {
      pdfBuffer = inputBuffer;
    } else {
      let cachedLoaded = false;
      if (cachedPdfPath) {
        try {
          const cachedStream =
            await this.storageService.getFileStream(cachedPdfPath);
          const candidate = await this.readStreamWithLimit(
            cachedStream,
            this.maxFileBytes,
          );
          if (detectManuscriptFormat(candidate, cachedPdfPath) === 'pdf') {
            pdfBuffer = candidate;
            usedCachedPdf = true;
            cachedLoaded = true;
          }
        } catch {
          // Fall back to DOCX-to-PDF conversion if cached PDF is unavailable/invalid
        }
      }

      if (!cachedLoaded) {
        pdfBuffer = await this.processService.convertDocxBufferToPdfBuffer(
          inputBuffer,
          path.basename(inputPath),
        );
      }
    }

    const inspection = await inspectPdfTextLayer(pdfBuffer!);
    if (!inspection.hasUsableText) {
      return {
        status: 'scanned_no_text',
        parserName: 'grobid',
        parserVersion: null,
        sourceFormat,
        usedCachedPdf,
        pageCount: inspection.pageCount,
        warnings: [
          'PDF contains no extractable text layer (likely scanned or image-based).',
        ],
        references: [],
      };
    }

    const teiXml = await this.callGrobidProcessReferences(pdfBuffer!);

    let parsed;
    try {
      parsed = parseGrobidTeiReferences(teiXml);
    } catch (error) {
      if (error instanceof TeiParseError) {
        throw new BadGatewayException(error.message);
      }
      throw error;
    }

    const runWarnings: string[] = [];
    if (parsed.references.length === 0) {
      runWarnings.push(
        'No bibliography entries were detected in the document.',
      );
    }
    const incompleteCount = parsed.references.filter(
      (r) => r.warnings.length > 0,
    ).length;
    if (incompleteCount > 0) {
      runWarnings.push(
        `${incompleteCount} reference(s) have incomplete parsed metadata.`,
      );
    }

    return {
      status: runWarnings.length > 0 ? 'completed_with_warnings' : 'completed',
      parserName: 'grobid',
      parserVersion: parsed.parserVersion,
      sourceFormat,
      usedCachedPdf,
      pageCount: inspection.pageCount,
      warnings: runWarnings,
      references: parsed.references,
    };
  }

  private async callGrobidProcessReferences(
    pdfBuffer: Buffer,
  ): Promise<string> {
    const formData = new FormData();
    const pdfBlob = new Blob([new Uint8Array(pdfBuffer)], {
      type: 'application/pdf',
    });
    formData.append('input', pdfBlob, 'manuscript.pdf');
    formData.append('includeRawCitations', '1');
    formData.append('consolidateCitations', '0');

    let response: Response;
    try {
      response = await fetch(`${this.grobidUrl}/api/processReferences`, {
        method: 'POST',
        body: formData,
        signal: AbortSignal.timeout(this.grobidTimeoutMs),
      });
    } catch (error) {
      const isTimeout =
        error instanceof Error &&
        (error.name === 'TimeoutError' || error.name === 'AbortError');
      if (isTimeout) {
        throw new ServiceUnavailableException(
          'Reference extraction timed out while waiting for GROBID.',
        );
      }
      throw new ServiceUnavailableException(
        'Reference extraction service (GROBID) is unavailable.',
      );
    }

    if (response.status === 503) {
      throw new ServiceUnavailableException(
        'Reference extraction service (GROBID) is currently busy.',
      );
    }

    if (!response.ok) {
      throw new BadGatewayException(
        `GROBID reference extraction failed with status ${response.status}.`,
      );
    }

    return await response.text();
  }
}
