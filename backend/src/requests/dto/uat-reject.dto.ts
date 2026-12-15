import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class UatRejectDto {
  @ApiProperty({
    example: 'Exported CSV is missing the VAT breakdown column requested by Finance',
    description: 'Required feedback explaining why UAT was rejected',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(3000)
  feedback!: string;
}
