import { ApiPropertyOptional } from '@nestjs/swagger';
import { TechnicalSeverity } from '@prisma/client';
import {
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class TriageRequestDto {
  @ApiPropertyOptional({
    example: 'a3b4c5d6-e7f8-9012-3456-7890abcdef12',
    description: 'Confirm or update the affected Gear module ID',
  })
  @IsOptional()
  @IsUUID()
  gearModuleId?: string;

  @ApiPropertyOptional({
    example: 'Custom Reporting Tool',
    description: 'Required if the confirmed Gear module is Other',
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  gearModuleOther?: string;

  @ApiPropertyOptional({
    enum: TechnicalSeverity,
    example: TechnicalSeverity.HIGH,
    description: 'Technology-validated technical severity (US-013 / US-027)',
  })
  @IsOptional()
  @IsEnum(TechnicalSeverity)
  technicalSeverity?: TechnicalSeverity;

  @ApiPropertyOptional({
    example: 'Backend Engineering',
    description: 'Team to route the request to for technical assessment',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  assignedTeam?: string;

  @ApiPropertyOptional({
    example: 'Verified completeness; no duplicate found.',
    description: 'Triage review notes',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  triageNotes?: string;
}
