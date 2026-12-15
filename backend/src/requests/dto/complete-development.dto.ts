import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
} from 'class-validator';

export class CompleteDevelopmentDto {
  @ApiProperty({
    example: true,
    description: 'Confirms implementation work is completed',
  })
  @IsBoolean()
  implementationCompleted!: boolean;

  @ApiProperty({
    example: true,
    description: 'Confirms code review is completed before QA handover',
  })
  @IsBoolean()
  codeReviewCompleted!: boolean;

  @ApiPropertyOptional({
    example: 'Implemented refund validation and added unit/integration tests',
    description: 'Summary of completed implementation for QA',
  })
  @IsOptional()
  @IsString()
  @MaxLength(3000)
  implementationNotes?: string;

  @ApiPropertyOptional({
    example: 'https://github.com/org/repo/pull/412',
    description: 'Link to the reviewed pull request',
  })
  @IsOptional()
  @IsUrl(
    { require_tld: false },
    {
      message:
        'Pull Request URL must be a valid URL (e.g. https://github.com/org/repo/pull/412)',
    },
  )
  @MaxLength(500)
  pullRequestUrl?: string;

  @ApiPropertyOptional({
    example: 'Approved by Senior Backend Engineer',
    description: 'Notes from code review',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  codeReviewNotes?: string;
}
