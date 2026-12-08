import 'reflect-metadata';
import { describe, expect, it, jest } from '@jest/globals';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ExtractRegexReferencesQueryDto } from './dto/process-path-query.dto';
import { ProcessController } from './process.controller';
import type { ProcessService } from './process.service';
import type { GrobidService } from './grobid/grobid.service';
import type { RegexReferenceService } from './grobid/regex-reference.service';

describe('ProcessController & ExtractRegexReferencesQueryDto', () => {
  it('validates relative inputPath and 64-char hex expectedSha256', async () => {
    const valid = plainToInstance(ExtractRegexReferencesQueryDto, {
      inputPath: 'submissions/v1/reviewer.pdf',
      expectedSha256: 'a'.repeat(64),
    });
    expect(await validate(valid)).toHaveLength(0);

    const traversal = plainToInstance(ExtractRegexReferencesQueryDto, {
      inputPath: '../secrets/reviewer.pdf',
      expectedSha256: 'a'.repeat(64),
    });
    expect((await validate(traversal)).length).toBeGreaterThan(0);

    const badHash = plainToInstance(ExtractRegexReferencesQueryDto, {
      inputPath: 'submissions/v1/reviewer.pdf',
      expectedSha256: 'not-a-sha256',
    });
    expect((await validate(badHash)).length).toBeGreaterThan(0);
  });

  it('routes extract-references-regex exclusively to RegexReferenceService without invoking GrobidService', async () => {
    const regexResult = {
      status: 'completed' as const,
      parserName: 'regex' as const,
      parserVersion: null,
      sourceFormat: 'pdf' as const,
      usedCachedPdf: false,
      pageCount: 1,
      warnings: [],
      references: [],
    };
    const extractGrobidMock =
      jest.fn<GrobidService['extractReferencesFromStorage']>();
    const extractRegexMock = jest.fn<
      RegexReferenceService['extractReferencesFromStorage']
    >(() => Promise.resolve(regexResult));
    const grobidService = {
      extractReferencesFromStorage: extractGrobidMock,
      checkHealth: jest.fn(),
    } as unknown as GrobidService;
    const regexService = {
      extractReferencesFromStorage: extractRegexMock,
    } as unknown as RegexReferenceService;
    const controller = new ProcessController(
      {} as ProcessService,
      grobidService,
      regexService,
    );

    const result = await controller.extractReferencesRegex({
      inputPath: 'submissions/reviewer.pdf',
      expectedSha256: 'b'.repeat(64),
    });

    expect(result).toEqual(regexResult);
    expect(extractRegexMock).toHaveBeenCalledWith(
      'submissions/reviewer.pdf',
      'b'.repeat(64),
    );
    expect(extractGrobidMock).not.toHaveBeenCalled();
  });
});
