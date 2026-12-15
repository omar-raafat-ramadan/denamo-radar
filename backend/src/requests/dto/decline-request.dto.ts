import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class DeclineRequestDto {
  @ApiProperty({
    example: 'a3b4c5d6-e7f8-9012-3456-7890abcdef12',
    description:
      'ID of an active FEATURE_DECLINE (for features) or DEFECT_DECLINE (for defects) reason',
  })
  @IsUUID()
  reasonId!: string;

  @ApiPropertyOptional({
    example: 'Duplicate of FEAT-00012.',
    description: 'Optional additional comment from the reviewer',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  comment?: string;
}
