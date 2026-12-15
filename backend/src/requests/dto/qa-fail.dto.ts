import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class QaFailDto {
  @ApiProperty({
    example: 'VAT rounding still off by 0.01 on credit memos with 3+ line items',
    description: 'Detailed description of QA failure for Engineering rework',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(3000)
  failureDetails!: string;

  @ApiPropertyOptional({
    example: 'Tested on staging build #412 using Chrome 131',
    description: 'Optional additional QA notes or environment details',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;
}
