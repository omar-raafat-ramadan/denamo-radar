import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class HodRejectRequestDto {
  @ApiProperty({
    example: 'a3b4c5d6-e7f8-9012-3456-7890abcdef12',
    description: 'ID of an active HOD_REJECTION reason',
  })
  @IsUUID()
  reasonId!: string;

  @ApiPropertyOptional({
    example: 'Please align with Q2 priorities before resubmitting.',
    description: 'Optional additional comment from the HOD',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  comment?: string;
}
