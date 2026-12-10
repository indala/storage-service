import { BadRequestException, Injectable } from '@nestjs/common';
import { createHash } from 'node:crypto';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { validateXML } from 'xmllint-wasm';
import { StorageService } from '../../storage/storage.service';

const MAX_JATS_BYTES = 10 * 1024 * 1024;
const SCHEMA_VERSION = '1.3';

export interface JatsValidationIssue {
  code: string;
  severity: 'error' | 'warning';
  message: string;
  path?: string;
}

export interface JatsValidationResult {
  success: true;
  valid: boolean;
  validatorName: string;
  schemaVersion: string;
  issues: JatsValidationIssue[];
}

@Injectable()
export class JatsValidationService {
  private schemaFilesPromise: Promise<
    Array<{ fileName: string; contents: string }>
  > | null = null;

  constructor(private readonly storageService: StorageService) {}

  async validateStoredJats(
    inputPath: string,
    expectedSha256: string,
  ): Promise<JatsValidationResult> {
    if (!/^[a-f0-9]{64}$/i.test(expectedSha256)) {
      throw new BadRequestException(
        'expectedSha256 must be a 64-character SHA-256 digest.',
      );
    }

    const stream = await this.storageService.getFileStream(inputPath);
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    for await (const chunk of stream) {
      const buffer: Buffer = Buffer.from(chunk as Uint8Array);
      totalBytes += buffer.length;
      if (totalBytes > MAX_JATS_BYTES) {
        throw new BadRequestException(
          'JATS XML exceeds the 10 MiB validation limit.',
        );
      }
      chunks.push(buffer);
    }

    const xmlBuffer = Buffer.concat(chunks);
    const actualSha256 = createHash('sha256').update(xmlBuffer).digest('hex');
    if (actualSha256 !== expectedSha256.toLowerCase()) {
      throw new BadRequestException(
        'Stored JATS checksum does not match the expected SHA-256 snapshot.',
      );
    }

    let xml: string;
    try {
      xml = new TextDecoder('utf-8', { fatal: true }).decode(xmlBuffer);
    } catch {
      throw new BadRequestException('JATS XML must be valid UTF-8 text.');
    }
    if (xml.includes('\u0000')) {
      throw new BadRequestException(
        'JATS XML must not contain NUL characters.',
      );
    }
    if (/<!DOCTYPE|<!ENTITY/i.test(xml)) {
      throw new BadRequestException(
        'JATS XML must not declare external document types or entities.',
      );
    }

    const schemaFiles = await this.loadSchemaFiles();
    const mainSchema = schemaFiles.find(
      (file) => file.fileName === 'JATS-journalpublishing1-3.xsd',
    );
    if (!mainSchema) {
      throw new Error(
        'Bundled JATS 1.3 Publishing schema entry point is missing.',
      );
    }

    const preload = schemaFiles.filter(
      (file) => file.fileName !== mainSchema.fileName,
    );
    const validation = await validateXML({
      xml: [{ fileName: 'production.xml', contents: xml }],
      schema: [mainSchema],
      preload,
      initialMemoryPages: 512,
      maxMemoryPages: 2048,
    });

    const issues: JatsValidationIssue[] = validation.errors.map((error) => ({
      code: 'JATS_XSD_VALIDATION',
      severity: 'error',
      message: error.message.slice(0, 2000),
      ...(error.loc?.lineNumber
        ? { path: `line:${error.loc.lineNumber}` }
        : {}),
    }));

    if (!validation.valid && issues.length === 0) {
      issues.push({
        code: 'JATS_XSD_VALIDATION',
        severity: 'error',
        message:
          validation.rawOutput.slice(0, 2000) ||
          'JATS 1.3 XSD validation failed.',
      });
    }

    return {
      success: true,
      valid: validation.valid,
      validatorName: 'xmllint-wasm/libxml2',
      schemaVersion: SCHEMA_VERSION,
      issues,
    };
  }

  private loadSchemaFiles(): Promise<
    Array<{ fileName: string; contents: string }>
  > {
    if (!this.schemaFilesPromise) {
      this.schemaFilesPromise = this.readSchemaFiles().catch(
        (error: unknown) => {
          this.schemaFilesPromise = null;
          throw error;
        },
      );
    }
    return this.schemaFilesPromise;
  }

  private async readSchemaFiles(): Promise<
    Array<{ fileName: string; contents: string }>
  > {
    const schemaCandidates = [
      path.join(process.cwd(), 'dist', 'process', 'jats', 'schema'),
      path.join(process.cwd(), 'src', 'process', 'jats', 'schema'),
    ];
    let schemaRoot: string | null = null;
    for (const candidate of schemaCandidates) {
      try {
        await fs.access(candidate);
        schemaRoot = candidate;
        break;
      } catch {
        // Try the next known build/source asset location.
      }
    }
    if (!schemaRoot)
      throw new Error(
        'Bundled JATS 1.3 Publishing schema directory is missing.',
      );
    const files: Array<{ fileName: string; contents: string }> = [];

    const visit = async (directory: string): Promise<void> => {
      const entries = await fs.readdir(directory, { withFileTypes: true });
      for (const entry of entries) {
        const absolutePath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
          await visit(absolutePath);
        } else if (
          entry.isFile() &&
          entry.name.toLowerCase().endsWith('.xsd')
        ) {
          const relativePath = path
            .relative(schemaRoot, absolutePath)
            .split(path.sep)
            .join('/');
          files.push({
            fileName: relativePath,
            contents: await fs.readFile(absolutePath, 'utf8'),
          });
        }
      }
    };

    await visit(schemaRoot);
    return files;
  }
}
