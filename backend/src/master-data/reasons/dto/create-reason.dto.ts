import { ApiProperty } from '@nestjs/swagger';
import { ReasonType } from '@prisma/client';
import { IsEnum, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateReasonDto {
  @ApiProperty({
    example: 'Not aligned with business priorities',
    description: 'Reason display text',
  })
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  label!: string;

  @ApiProperty({
    enum: ReasonType,
    example: ReasonType.HOD_REJECTION,
    description: 'Decision type that owns this reason',
  })
  @IsEnum(ReasonType)
  type!: ReasonType;
}
