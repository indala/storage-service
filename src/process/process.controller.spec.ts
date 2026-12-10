import 'reflect-metadata';
import { describe, expect, it, jest } from '@jest/globals';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ExtractRegexReferencesQueryDto } from './dto/process-path-query.dto';
import { ValidateJatsQueryDto } from './jats/validate-jats-query.dto';
import { ProcessController } from './process.controller';
import type { ProcessService } from './process.service';
import type { GrobidService } from './grobid/grobid.service';
import type { RegexReferenceService } from './grobid/regex-reference.service';
import type { JatsValidationService } from './jats/jats-validation.service';

describe('ProcessController & ExtractRegexReferencesQueryDto', () => {
  it('validates JATS validation requests with a relative path and SHA-256 digest', async () => {
    const valid = plainToInstance(ValidateJatsQueryDto, {
      inputPath: 'production/12/versions/1/article.xml',
      expectedSha256: 'a'.repeat(64),
    });
    expect(await validate(valid)).toHaveLength(0);

    const traversal = plainToInstance(ValidateJatsQueryDto, {
      inputPath: '../secrets/article.xml',
      expectedSha256: 'a'.repeat(64),
    });
    expect((await validate(traversal)).length).toBeGreaterThan(0);
  });
  it('routes validate-jats to the local JATS validation service', async () => {
    const validationResult = {
      success: true as const,
      valid: true,
      validatorName: 'xmllint-wasm/libxml2',
      schemaVersion: '1.3',
      issues: [],
    };
    const validateJatsMock = jest.fn<
      JatsValidationService['validateStoredJats']
    >(() => Promise.resolve(validationResult));
    const controller = new ProcessController(
      {} as ProcessService,
      {} as GrobidService,
      {} as RegexReferenceService,
      {
        validateStoredJats: validateJatsMock,
      } as unknown as JatsValidationService,
    );

    const result = await controller.validateJats({
      inputPath: 'production/12/versions/1/article.xml',
      expectedSha256: 'c'.repeat(64),
    });

    expect(result).toEqual(validationResult);
    expect(validateJatsMock).toHaveBeenCalledWith(
      'production/12/versions/1/article.xml',
      'c'.repeat(64),
    );
  });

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
      {} as JatsValidationService,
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
