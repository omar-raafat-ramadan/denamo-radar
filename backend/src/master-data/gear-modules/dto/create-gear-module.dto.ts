import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateGearModuleDto {
  @ApiProperty({
    example: 'Sales & Customers',
    description: 'Gear module display name',
  })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name!: string;

  @ApiPropertyOptional({
    example: false,
    description: 'Whether selecting this module requires an additional text field',
  })
  @IsOptional()
  @IsBoolean()
  isOther?: boolean;

  @ApiPropertyOptional({
    example: 1,
    description: 'Display sort order',
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
