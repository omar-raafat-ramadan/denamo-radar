import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TechnicalSeverity } from '@prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class TechnicalAssessmentDto {
  @ApiPropertyOptional({
    example: true,
    description: 'Whether the defect is reproducible (required for defects)',
  })
  @IsOptional()
  @IsBoolean()
  isReproducible?: boolean;

  @ApiPropertyOptional({
    example: 'Reproduced consistently on staging with split shipments.',
    description: 'Additional notes on reproducibility',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  reproducibilityNotes?: string;

  @ApiProperty({
    example: 'Affects invoice calculation service and VAT ledger posting.',
    description: 'Technical impact analysis',
  })
  @IsString()
  @MinLength(3)
  @MaxLength(4000)
  technicalImpact!: string;

  @ApiPropertyOptional({
    example: 'Requires regression testing on all existing tax rules.',
    description: 'Identified technical risks',
  })
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  technicalRisks?: string;

  @ApiPropertyOptional({
    example: 'Depends on ERP tax engine API v2.',
    description: 'Identified technical dependencies',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  technicalDependencies?: string;

  @ApiProperty({
    example: '3 days / 5 story points',
    description: 'Estimated implementation effort',
  })
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  estimatedEffort!: string;

  @ApiProperty({
    enum: TechnicalSeverity,
    example: TechnicalSeverity.HIGH,
    description: 'Confirmed technical severity',
  })
  @IsEnum(TechnicalSeverity)
  technicalSeverity!: TechnicalSeverity;
}
