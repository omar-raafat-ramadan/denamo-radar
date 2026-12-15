import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class UpdateGearModuleDto {
  @ApiPropertyOptional({
    example: 'Sales & Customers',
    description: 'Updated Gear module display name',
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({
    example: false,
    description: 'Whether selecting this module requires an additional text field',
  })
  @IsOptional()
  @IsBoolean()
  isOther?: boolean;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether this module is active and selectable in forms',
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({
    example: 1,
    description: 'Display sort order',
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
