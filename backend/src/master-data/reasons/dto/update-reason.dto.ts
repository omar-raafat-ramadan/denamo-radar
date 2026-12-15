import { ApiPropertyOptional } from '@nestjs/swagger';
import { ReasonType } from '@prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateReasonDto {
  @ApiPropertyOptional({
    example: 'Out of current quarter scope',
    description: 'Updated reason display text',
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  label?: string;

  @ApiPropertyOptional({
    enum: ReasonType,
    example: ReasonType.FEATURE_DECLINE,
    description: 'Updated decision type',
  })
  @IsOptional()
  @IsEnum(ReasonType)
  type?: ReasonType;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether this reason is active and selectable',
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
