import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PrioritizationDecision, RequestPriority } from '@prisma/client';
import {
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class PrioritizeRequestDto {
  @ApiProperty({
    enum: PrioritizationDecision,
    example: PrioritizationDecision.APPROVE,
    description: 'Decision: APPROVE, DEFER, or DECLINE',
  })
  @IsEnum(PrioritizationDecision)
  decision!: PrioritizationDecision;

  @ApiPropertyOptional({
    enum: RequestPriority,
    example: RequestPriority.HIGH,
    description: 'Implementation priority (required when decision is APPROVE)',
  })
  @IsOptional()
  @IsEnum(RequestPriority)
  priority?: RequestPriority;

  @ApiPropertyOptional({
    example: 'Deferred to Q3 pending ERP v2 migration.',
    description: 'Mandatory reason when decision is DEFER (US-032)',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  deferralReason?: string;

  @ApiPropertyOptional({
    example: 'a3b4c5d6-e7f8-9012-3456-7890abcdef12',
    description:
      'Mandatory active reason ID when decision is DECLINE (FEATURE_DECLINE or DEFECT_DECLINE)',
  })
  @IsOptional()
  @IsUUID()
  reasonId?: string;

  @ApiPropertyOptional({
    example: 'Aligned with Tech HOD and Product roadmap.',
    description: 'Optional decision comments',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  comment?: string;
}
