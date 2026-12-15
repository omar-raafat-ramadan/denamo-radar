import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class QaPassDto {
  @ApiProperty({
    example: true,
    description: 'Confirms all acceptance criteria have been verified',
  })
  @IsBoolean()
  acceptanceCriteriaVerified!: boolean;

  @ApiProperty({
    example: true,
    description: 'Confirms relevant regression testing has been completed',
  })
  @IsBoolean()
  regressionTestingCompleted!: boolean;

  @ApiPropertyOptional({
    example: 'Verified on staging with 3 invoice scenarios; regression suite passed',
    description: 'Optional QA test summary or verification notes',
  })
  @IsOptional()
  @IsString()
  @MaxLength(3000)
  notes?: string;
}
