import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UatApproveDto {
  @ApiPropertyOptional({
    example: 'Verified on staging with Finance team; meets all business requirements',
    description: 'Optional UAT approval feedback or notes',
  })
  @IsOptional()
  @IsString()
  @MaxLength(3000)
  feedback?: string;
}
