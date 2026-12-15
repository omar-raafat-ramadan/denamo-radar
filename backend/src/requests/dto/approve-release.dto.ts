import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class ApproveReleaseDto {
  @ApiPropertyOptional({
    example: 'Approved for Thursday evening production release window',
    description: 'Optional release authorization notes',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;
}
