import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
  PayloadTooLargeException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs/promises';
import * as path from 'path';
import { randomUUID } from 'crypto';
import { createReadStream, createWriteStream, ReadStream } from 'fs';
import { pipeline } from 'stream/promises';
import { Readable } from 'stream';

@Injectable()
export class StorageService {
  private readonly storageRoot: string;

  constructor(private readonly configService: ConfigService) {
    // Default to a folder outside the project directory if not specified (e.g. d:/lab2/storage)
    const configuredDir = this.configService.get<string>('STORAGE_DIR');
    this.storageRoot = configuredDir
      ? path.resolve(configuredDir)
      : path.resolve(process.cwd(), './storage');
  }

  async checkReadiness(): Promise<void> {
    await fs.mkdir(this.storageRoot, { recursive: true });
    await fs.access(this.storageRoot);
  }

  /**
   * Resolves a relative path within the base storage root and prevents directory traversal.
   */
  private resolveSafePath(relativePath: string): string {
    if (!relativePath || relativePath.includes('\0')) {
      throw new BadRequestException('A valid storage path is required.');
    }

    const cleanPath = relativePath.replace(/^[/\\]+/, '');
    const resolvedTarget = path.resolve(this.storageRoot, cleanPath);
    const relativeTarget = path.relative(this.storageRoot, resolvedTarget);

    if (
      relativeTarget === '..' ||
      relativeTarget.startsWith(`..${path.sep}`) ||
      path.isAbsolute(relativeTarget)
    ) {
      throw new BadRequestException(
        'Unsafe path: Directory traversal detected.',
      );
    }

    return resolvedTarget;
  }

  /**
   * Ensures the deepest existing ancestor of a resolved target path does not escape
   * the storage root through a symlink.
   */
  private async assertNoSymlinkEscape(targetPath: string): Promise<void> {
    let realRoot: string;
    try {
      realRoot = await fs.realpath(this.storageRoot);
    } catch (error: unknown) {
      if (isNodeError(error) && error.code === 'ENOENT') {
        return;
      }
      throw error;
    }

    let current = targetPath;
    while (true) {
      try {
        const realCurrent = await fs.realpath(current);
        const rel = path.relative(realRoot, realCurrent);
        if (
          rel === '..' ||
          rel.startsWith(`..${path.sep}`) ||
          path.isAbsolute(rel)
        ) {
          throw new BadRequestException(
            'Unsafe path: Symlink escape detected.',
          );
        }
        return;
      } catch (error: unknown) {
        if (error instanceof BadRequestException) {
          throw error;
        }
        if (isNodeError(error) && error.code === 'ENOENT') {
          const parent = path.dirname(current);
          if (parent === current) {
            return;
          }
          current = parent;
          continue;
        }
        throw error;
      }
    }
  }

  /**
   * Writes a readable stream atomically to disk at the specified relative location.
   */
  async uploadFile(
    relativePath: string,
    fileStream: Readable & { truncated?: boolean },
  ): Promise<string> {
    const targetPath = this.resolveSafePath(relativePath);
    await this.assertNoSymlinkEscape(targetPath);
    const parentDir = path.dirname(targetPath);
    const tempPath = path.join(parentDir, `.${path.basename(targetPath)}.${randomUUID()}.tmp`);

    try {
      await fs.mkdir(parentDir, { recursive: true });
      await this.assertNoSymlinkEscape(parentDir);
      const writeStream = createWriteStream(tempPath);
      await pipeline(fileStream, writeStream);

      if (fileStream.truncated) {
        await fs.unlink(tempPath).catch(() => undefined);
        throw new PayloadTooLargeException('Uploaded file exceeded the maximum allowed size.');
      }

      await fs.rename(tempPath, targetPath);
      return relativePath;
    } catch (error) {
      await fs.unlink(tempPath).catch(() => undefined);
      if (
        error instanceof PayloadTooLargeException ||
        (error as { code?: string })?.code === 'FST_REQ_FILE_TOO_LARGE'
      ) {
        throw new PayloadTooLargeException('Uploaded file exceeded the maximum allowed size.');
      }
      if (error instanceof BadRequestException) {
        throw error;
      }
      console.error('Failed to write file to %s:', targetPath, error);
      throw new BadRequestException('Failed to upload file to storage.');
    }
  }

  /**
   * Returns a file read stream and its byte size for downloading/serving.
   */
  async getFileStreamWithSize(
    relativePath: string,
  ): Promise<{ stream: ReadStream; size: number }> {
    const targetPath = this.resolveSafePath(relativePath);
    await this.assertNoSymlinkEscape(targetPath);

    try {
      const stat = await fs.stat(targetPath);
      return { stream: createReadStream(targetPath), size: stat.size };
    } catch {
      throw new NotFoundException('Requested file not found in storage.');
    }
  }

  /**
   * Returns a file read stream for downloading/serving.
   */
  async getFileStream(relativePath: string): Promise<ReadStream> {
    const targetPath = this.resolveSafePath(relativePath);
    await this.assertNoSymlinkEscape(targetPath);

    try {
      await fs.access(targetPath);
      return createReadStream(targetPath);
    } catch {
      throw new NotFoundException('Requested file not found in storage.');
    }
  }

  /**
   * Deletes a file from storage.
   */
  async deleteFile(relativePath: string): Promise<void> {
    const targetPath = this.resolveSafePath(relativePath);
    await this.assertNoSymlinkEscape(targetPath);

    try {
      await fs.access(targetPath);
      await fs.unlink(targetPath);
      console.log('Deleted file: %s', targetPath);
    } catch (error: unknown) {
      if (isNodeError(error) && error.code === 'ENOENT') {
        return;
      }

      console.error('Failed to delete file from storage: %s', targetPath, error);
      throw new InternalServerErrorException(
        'Failed to delete file from storage.',
      );
    }
  }

  /**
   * Recursively calculates the total size of all files inside the storage root directory.
   */
  async getStorageSize(): Promise<number> {
    const calculateSize = async (dirPath: string): Promise<number> => {
      let totalSize = 0;
      const entries = await fs.readdir(dirPath, { withFileTypes: true });
      for (const entry of entries) {
        const entryPath = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
          totalSize += await calculateSize(entryPath);
        } else if (entry.isFile()) {
          const stats = await fs.stat(entryPath);
          totalSize += stats.size;
        }
      }
      return totalSize;
    };

    try {
      return await calculateSize(this.storageRoot);
    } catch (error: unknown) {
      if (isNodeError(error) && error.code === 'ENOENT') {
        return 0;
      }
      console.error('Error calculating storage size.', error);
      throw new InternalServerErrorException(
        'Unable to calculate storage size.',
      );
    }
  }

  /**
   * Recursively calculates detailed storage metrics (total size and file count).
   */
  async getStorageStats(): Promise<{
    sizeBytes: number;
    sizeMB: number;
    fileCount: number;
  }> {
    let totalSize = 0;
    let fileCount = 0;

    const scanDir = async (dirPath: string): Promise<void> => {
      const entries = await fs.readdir(dirPath, { withFileTypes: true });
      for (const entry of entries) {
        const entryPath = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
          await scanDir(entryPath);
        } else if (entry.isFile()) {
          const stats = await fs.stat(entryPath);
          totalSize += stats.size;
          fileCount += 1;
        }
      }
    };

    try {
      await scanDir(this.storageRoot);
    } catch (error: unknown) {
      if (isNodeError(error) && error.code === 'ENOENT') {
        return { sizeBytes: 0, sizeMB: 0, fileCount: 0 };
      }
      console.error('Error scanning storage directory.', error);
      throw new InternalServerErrorException(
        'Unable to calculate storage statistics.',
      );
    }
    const sizeMB = Math.round((totalSize / (1024 * 1024)) * 100) / 100;
    return { sizeBytes: totalSize, sizeMB, fileCount };
  }
}

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
  return typeof error === 'object' && error !== null && 'code' in error;
}
