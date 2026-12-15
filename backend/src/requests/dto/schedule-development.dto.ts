import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DevelopmentPlanType } from '@prisma/client';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class ScheduleDevelopmentDto {
  @ApiProperty({
    enum: DevelopmentPlanType,
    example: DevelopmentPlanType.SPRINT,
    description: 'Schedule into BACKLOG or SPRINT plan',
  })
  @IsEnum(DevelopmentPlanType)
  developmentPlanType!: DevelopmentPlanType;

  @ApiPropertyOptional({
    example: 'Sprint 24',
    description: 'Sprint identifier when scheduled into a sprint',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  sprintName?: string;

  @ApiPropertyOptional({
    description: 'Developer user ID assigned to implement the request',
  })
  @IsOptional()
  @IsUUID()
  assignedDeveloperId?: string;

  @ApiPropertyOptional({
    example: '2026-12-20T00:00:00.000Z',
    description: 'Planned development start date',
  })
  @IsOptional()
  @IsDateString()
  targetStartDate?: string;

  @ApiPropertyOptional({
    example: '2026-12-28T00:00:00.000Z',
    description: 'Planned development completion date',
  })
  @IsOptional()
  @IsDateString()
  targetCompletionDate?: string;

  @ApiPropertyOptional({
    example: 'Coordinate with Logistics team before DB migration',
    description: 'Additional scheduling or implementation notes',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  developmentNotes?: string;
}
