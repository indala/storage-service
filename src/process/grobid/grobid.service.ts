import {
  BadGatewayException,
  BadRequestException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { createHash } from 'crypto';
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
  private readonly maxTeiResponseBytes: number;

  constructor(
    private readonly configService: ConfigService,
    private readonly storageService: StorageService,
    private readonly processService: ProcessService,
  ) {
    const configuredUrl = this.configService.get<string>('GROBID_URL')?.trim();
    const allowedHosts = new Set(
      (this.configService.get<string>('GROBID_ALLOWED_HOSTS') ?? '')
        .split(',')
        .map((host) => host.trim().toLowerCase())
        .filter(Boolean),
    );

    if (configuredUrl) {
      let parsedUrl: URL;
      try {
        parsedUrl = new URL(configuredUrl);
      } catch {
        throw new Error('GROBID_URL must be a valid absolute URL.');
      }
      if (
        parsedUrl.protocol !== 'https:' ||
        parsedUrl.username ||
        parsedUrl.password ||
        parsedUrl.search ||
        parsedUrl.hash ||
        (parsedUrl.pathname !== '/' && parsedUrl.pathname !== '') ||
        !allowedHosts.has(parsedUrl.hostname.toLowerCase())
      ) {
        throw new Error(
          'GROBID_URL must use HTTPS and its hostname must be explicitly listed in GROBID_ALLOWED_HOSTS.',
        );
      }
      this.grobidUrl = parsedUrl.origin;
    } else {
      this.grobidUrl = undefined;
    }

    this.grobidTimeoutMs =
      this.configService.get<number>('GROBID_TIMEOUT_MS') ?? 90_000;
    this.maxFileBytes =
      this.configService.get<number>('EXTRACTION_MAX_FILE_BYTES') ??
      50 * 1024 * 1024;
    this.maxTeiResponseBytes =
      this.configService.get<number>('GROBID_MAX_RESPONSE_BYTES') ??
      20 * 1024 * 1024;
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
        redirect: 'error',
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
    expectedSha256: string,
    cachedPdfPath?: string,
    expectedCachedPdfSha256?: string,
  ): Promise<ExtractReferencesResult> {
    if (!this.grobidUrl) {
      throw new ServiceUnavailableException(
        'Reference extraction service is not configured.',
      );
    }

    if (!/^[a-f0-9]{64}$/i.test(expectedSha256)) {
      throw new BadRequestException(
        'expectedSha256 must be a 64-character SHA-256 digest.',
      );
    }

    const inputStream = await this.storageService.getFileStream(inputPath);
    const inputBuffer = await this.readStreamWithLimit(
      inputStream,
      this.maxFileBytes,
    );
    const actualSourceSha256 = createHash('sha256')
      .update(inputBuffer)
      .digest('hex');
    if (actualSourceSha256 !== expectedSha256.toLowerCase()) {
      throw new BadRequestException(
        'Stored manuscript checksum does not match the expected SHA-256 snapshot.',
      );
    }
    const sourceFormat = detectManuscriptFormat(inputBuffer, inputPath);

    let pdfBuffer: Buffer;
    let usedCachedPdf = false;

    if (sourceFormat === 'pdf') {
      pdfBuffer = inputBuffer;
    } else {
      let cachedLoaded = false;
      if (cachedPdfPath) {
        if (
          !expectedCachedPdfSha256 ||
          !/^[a-f0-9]{64}$/i.test(expectedCachedPdfSha256)
        ) {
          throw new BadRequestException(
            'A valid expectedCachedPdfSha256 is required when cachedPdfPath is supplied.',
          );
        }
        const cachedStream =
          await this.storageService.getFileStream(cachedPdfPath);
        const candidate = await this.readStreamWithLimit(
          cachedStream,
          this.maxFileBytes,
        );
        const actualCachedPdfSha256 = createHash('sha256')
          .update(candidate)
          .digest('hex');
        if (actualCachedPdfSha256 !== expectedCachedPdfSha256.toLowerCase()) {
          throw new BadRequestException(
            'Cached PDF checksum does not match the expected SHA-256 snapshot.',
          );
        }
        if (detectManuscriptFormat(candidate, cachedPdfPath) !== 'pdf') {
          throw new BadRequestException(
            'cachedPdfPath does not contain a valid PDF.',
          );
        }
        pdfBuffer = candidate;
        usedCachedPdf = true;
        cachedLoaded = true;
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
        redirect: 'error',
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

    if (!response.body) {
      throw new BadGatewayException('GROBID returned an empty response body.');
    }

    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value) continue;
        totalBytes += value.byteLength;
        if (totalBytes > this.maxTeiResponseBytes) {
          await reader.cancel();
          throw new BadGatewayException(
            `GROBID TEI response exceeds the configured limit (${this.maxTeiResponseBytes} bytes).`,
          );
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }

    const combined = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      combined.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return new TextDecoder('utf-8', { fatal: true }).decode(combined);
  }
}
