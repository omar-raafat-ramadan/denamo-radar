import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class RecordReleaseDto {
  @ApiProperty({
    example: 'v2.14.0',
    description: 'Production release version identifier',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  releaseVersion!: string;

  @ApiPropertyOptional({
    example: '2026-12-20T22:00:00.000Z',
    description: 'Production deployment date/time (defaults to now)',
  })
  @IsOptional()
  @IsDateString()
  deploymentDate?: string;

  @ApiPropertyOptional({
    example: 'Deployed VAT calculation fix with zero downtime',
    description: 'Optional release notes for the requester and stakeholders',
  })
  @IsOptional()
  @IsString()
  @MaxLength(3000)
  releaseNotes?: string;
}
