import { Controller, Get, Post, Query, Body, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from '../auth/api-key.guard';
import { ProcessService } from './process.service';
import { GrobidService } from './grobid/grobid.service';
import { RegexReferenceService } from './grobid/regex-reference.service';
import { JatsValidationService } from './jats/jats-validation.service';
import { ValidateJatsQueryDto } from './jats/validate-jats-query.dto';
import type { ExtractReferencesResult } from './grobid/types';
import {
  BrandingMetadataDto,
  IssueBookMetadataDto,
} from './dto/process-metadata.dto';
import {
  ExtractReferencesQueryDto,
  ExtractRegexReferencesQueryDto,
  IssueBookPathQueryDto,
  ProcessPathQueryDto,
} from './dto/process-path-query.dto';

@Controller('process')
@UseGuards(ApiKeyGuard)
export class ProcessController {
  constructor(
    private readonly processService: ProcessService,
    private readonly grobidService: GrobidService,
    private readonly regexReferenceService: RegexReferenceService,
    private readonly jatsValidationService: JatsValidationService,
  ) {}

  /**
   * Triggers docx-to-pdf conversion.
   * Expects query params:
   * ?inputPath=submissions/file.docx&outputPath=submissions/file.pdf
   */
  @Post('docx-to-pdf')
  async convertDocxToPdf(
    @Query() query: ProcessPathQueryDto,
  ): Promise<{ success: boolean; pdfPath: string; fileSize: number }> {
    const result = await this.processService.convertDocxToPdf(
      query.inputPath,
      query.outputPath,
    );
    return {
      success: true,
      pdfPath: result.pdfPath,
      fileSize: result.fileSize,
    };
  }

  /**
   * Applies header/footer branding to a PDF file in storage.
   * Expects query params:
   * ?inputPath=submissions/file.pdf&outputPath=published/file-branded.pdf
   * Expects JSON body with BrandingMetadata fields.
   */
  @Post('brand-pdf')
  async brandPdf(
    @Query() query: ProcessPathQueryDto,
    @Body() metadata: BrandingMetadataDto,
  ): Promise<{ success: boolean }> {
    await this.processService.brandPdf(
      query.inputPath,
      query.outputPath,
      metadata,
    );
    return { success: true };
  }

  /**
   * Generates a complete issue full-book PDF by creating a Table of Contents (TOC)
   * and merging all published article PDFs.
   */
  @Post('issue-book')
  async generateIssueBook(
    @Query() query: IssueBookPathQueryDto,
    @Body() metadata: IssueBookMetadataDto,
  ): Promise<{
    success: boolean;
    outputPath: string;
    totalPages: number;
    articleCount: number;
    fileSize: number;
  }> {
    return await this.processService.generateIssueBook(
      query.outputPath,
      metadata,
    );
  }

  /**
   * Publishing-stage structured reference extraction through the configured GROBID service.
   */
  @Post('extract-references')
  async extractReferences(
    @Query() query: ExtractReferencesQueryDto,
  ): Promise<ExtractReferencesResult> {
    return await this.grobidService.extractReferencesFromStorage(
      query.inputPath,
      query.expectedSha256,
      query.cachedPdfPath,
      query.expectedCachedPdfSha256,
    );
  }

  /**
   * Review-stage candidate extraction from the exact, verified reviewer PDF.
   * Uses local PDF text extraction and regex heuristics; it never calls GROBID.
   */
  @Post('extract-references-regex')
  async extractReferencesRegex(
    @Query() query: ExtractRegexReferencesQueryDto,
  ): Promise<ExtractReferencesResult> {
    return await this.regexReferenceService.extractReferencesFromStorage(
      query.inputPath,
      query.expectedSha256,
    );
  }

  /**
   * Validates the exact stored JATS artifact against the official NLM JATS 1.3 Publishing XSD.
   */
  @Post('validate-jats')
  async validateJats(@Query() query: ValidateJatsQueryDto) {
    return await this.jatsValidationService.validateStoredJats(
      query.inputPath,
      query.expectedSha256,
    );
  }

  /**
   * Checks whether the configured GROBID service is reachable.
   */
  @Get('grobid-health')
  async grobidHealth(): Promise<{ configured: boolean; healthy: boolean }> {
    return await this.grobidService.checkHealth();
  }
}
