import { ApiPropertyOptional } from '@nestjs/swagger';
import { ReasonType } from '@prisma/client';
import { Transform } from 'class-transformer';
import { IsBoolean, IsEnum, IsOptional } from 'class-validator';

export class QueryReasonsDto {
  @ApiPropertyOptional({
    enum: ReasonType,
    description: 'Filter reasons by decision type (HOD_REJECTION, FEATURE_DECLINE, DEFECT_DECLINE)',
  })
  @IsOptional()
  @IsEnum(ReasonType)
  type?: ReasonType;

  @ApiPropertyOptional({
    example: false,
    description: 'Include inactive reasons (for admin management)',
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  includeInactive?: boolean;
}
