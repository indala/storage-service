import 'reflect-metadata';
import {
  BadRequestException,
  PayloadTooLargeException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { afterEach, beforeEach, describe, expect, it } from '@jest/globals';
import * as fs from 'fs/promises';
import * as os from 'os';
import * as path from 'path';
import { Readable } from 'stream';
import { StorageService } from './storage.service';

async function readStreamToString(stream: NodeJS.ReadableStream): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString('utf8');
}

describe('StorageService', () => {
  let tempRoot: string;
  let storageDir: string;
  let service: StorageService;

  beforeEach(async () => {
    tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'ijitest-storage-'));
    storageDir = path.join(tempRoot, 'root');
    const configService = {
      get: (key: string) => (key === 'STORAGE_DIR' ? storageDir : undefined),
    } as unknown as ConfigService;
    service = new StorageService(configService);
  });

  afterEach(async () => {
    await fs.rm(tempRoot, { recursive: true, force: true });
  });

  it('writes uploaded files atomically with no leftover temp files', async () => {
    const stream = Readable.from(['hello atomic world']);
    const result = await service.uploadFile('submissions/paper.pdf', stream);

    expect(result).toBe('submissions/paper.pdf');
    const dirEntries = await fs.readdir(path.join(storageDir, 'submissions'));
    expect(dirEntries).toEqual(['paper.pdf']);
    const content = await fs.readFile(
      path.join(storageDir, 'submissions', 'paper.pdf'),
      'utf8',
    );
    expect(content).toBe('hello atomic world');
  });

  it('rejects truncated uploads with PayloadTooLargeException and cleans up temp files', async () => {
    const stream = Readable.from(['partial']) as Readable & {
      truncated?: boolean;
    };
    stream.truncated = true;

    await expect(
      service.uploadFile('submissions/too-big.pdf', stream),
    ).rejects.toBeInstanceOf(PayloadTooLargeException);

    const dirEntries = await fs.readdir(path.join(storageDir, 'submissions'));
    expect(dirEntries).toEqual([]);
  });

  it('maps FST_REQ_FILE_TOO_LARGE stream errors to PayloadTooLargeException and cleans up temp files', async () => {
    const stream = new Readable({
      read() {
        const err = Object.assign(new Error('Request file too large'), {
          code: 'FST_REQ_FILE_TOO_LARGE',
        });
        this.destroy(err);
      },
    });

    await expect(
      service.uploadFile('submissions/fastify-limit.pdf', stream),
    ).rejects.toBeInstanceOf(PayloadTooLargeException);

    const dirEntries = await fs.readdir(path.join(storageDir, 'submissions'));
    expect(dirEntries).toEqual([]);
  });

  it('returns stream and exact byte size from getFileStreamWithSize', async () => {
    await service.uploadFile('docs/sample.txt', Readable.from(['1234567890']));

    const { stream, size } = await service.getFileStreamWithSize('docs/sample.txt');
    expect(size).toBe(10);
    await expect(readStreamToString(stream)).resolves.toBe('1234567890');
  });

  it('returns zeros on ENOENT for getStorageSize and getStorageStats, and ignores missing files in deleteFile', async () => {
    await expect(service.getStorageSize()).resolves.toBe(0);
    await expect(service.getStorageStats()).resolves.toEqual({
      sizeBytes: 0,
      sizeMB: 0,
      fileCount: 0,
    });
    await expect(service.deleteFile('missing/file.pdf')).resolves.toBeUndefined();
  });

  it('rejects directory traversal paths', async () => {
    await expect(
      service.uploadFile('../outside.pdf', Readable.from(['nope'])),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rejects symlink escapes pointing outside storage root', async () => {
    const outsideDir = path.join(tempRoot, 'outside');
    await fs.mkdir(storageDir, { recursive: true });
    await fs.mkdir(outsideDir, { recursive: true });
    const linkPath = path.join(storageDir, 'escape-link');
    const linkType = process.platform === 'win32' ? 'junction' : 'dir';
    await fs.symlink(outsideDir, linkPath, linkType);

    await expect(
      service.uploadFile('escape-link/evil.pdf', Readable.from(['evil'])),
    ).rejects.toBeInstanceOf(BadRequestException);

    await fs.writeFile(path.join(outsideDir, 'secret.txt'), 'secret');
    await expect(
      service.getFileStreamWithSize('escape-link/secret.txt'),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
