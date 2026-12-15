import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class CloseRequestDto {
  @ApiProperty({
    example: true,
    description: 'Confirms the released functionality has been verified in production',
  })
  @IsBoolean()
  productionVerified!: boolean;

  @ApiPropertyOptional({
    example: 'Verified on production with live invoice #INV-98210; working as expected',
    description: 'Optional production verification and closure notes',
  })
  @IsOptional()
  @IsString()
  @MaxLength(3000)
  productionVerificationNotes?: string;
}
