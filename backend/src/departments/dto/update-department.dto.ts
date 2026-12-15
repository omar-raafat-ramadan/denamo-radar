import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';

export class UpdateDepartmentDto {
  @ApiPropertyOptional({
    example: 'Operations - Fulfilment',
    description: 'Updated department name',
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({
    example: 'a3b4c5d6-e7f8-9012-3456-7890abcdef12',
    nullable: true,
    description: 'User ID of the approving HOD, or null to unassign',
  })
  @IsOptional()
  @ValidateIf((_obj, value) => value !== null)
  @IsUUID()
  hodId?: string | null;
}
