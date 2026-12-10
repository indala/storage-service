import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

const RELATIVE_PATH_PATTERN =
  /^(?![\\/])(?![A-Za-z]:[\\/])(?!.*(?:^|[\\/])\.\.(?:[\\/]|$))[^\0]+$/;

export class ProcessPathQueryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  @Matches(RELATIVE_PATH_PATTERN, {
    message: 'inputPath must be a relative path without traversal segments',
  })
  inputPath!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  @Matches(RELATIVE_PATH_PATTERN, {
    message: 'outputPath must be a relative path without traversal segments',
  })
  outputPath!: string;
}

export class IssueBookPathQueryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  @Matches(RELATIVE_PATH_PATTERN, {
    message: 'outputPath must be a relative path without traversal segments',
  })
  outputPath!: string;
}

export class ExtractReferencesQueryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  @Matches(RELATIVE_PATH_PATTERN, {
    message: 'inputPath must be a relative path without traversal segments',
  })
  inputPath!: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-f0-9]{64}$/i, {
    message: 'expectedSha256 must be a 64-character SHA-256 hex digest',
  })
  expectedSha256!: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  @Matches(RELATIVE_PATH_PATTERN, {
    message: 'cachedPdfPath must be a relative path without traversal segments',
  })
  cachedPdfPath?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-f0-9]{64}$/i, {
    message:
      'expectedCachedPdfSha256 must be a 64-character SHA-256 hex digest',
  })
  expectedCachedPdfSha256?: string;
}

export class ExtractRegexReferencesQueryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  @Matches(RELATIVE_PATH_PATTERN, {
    message: 'inputPath must be a relative path without traversal segments',
  })
  inputPath!: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-f0-9]{64}$/i, {
    message: 'expectedSha256 must be a 64-character SHA-256 hex digest',
  })
  expectedSha256!: string;
}
