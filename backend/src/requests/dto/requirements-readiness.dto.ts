import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RequirementsReadinessDto {
  @ApiProperty({
    example:
      'As a Finance operator, I want VAT to be calculated per line item on split shipments.',
    description: 'Finalized user story or bug description',
  })
  @IsString()
  @MinLength(5)
  @MaxLength(4000)
  finalizedSpecification!: string;

  @ApiProperty({
    example:
      '- VAT is calculated once per line item\n- Split shipment totals match master order',
    description: 'Defined acceptance criteria',
  })
  @IsString()
  @MinLength(5)
  @MaxLength(4000)
  acceptanceCriteria!: string;

  @ApiPropertyOptional({
    example: 'Finance team sign-off on invoice PDF layout.',
    description: 'Required business or technical dependencies',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  readinessDependencies?: string;

  @ApiProperty({
    example: true,
    description:
      'Confirm Definition of Ready (must be true to move request to Planned)',
  })
  @IsBoolean()
  definitionOfReadyConfirmed!: boolean;

  @ApiPropertyOptional({
    example: 'Finance HOD, Operations Fulfilment Lead',
    description: 'Relevant business stakeholders collaborated with',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  stakeholdersConsulted?: string;
}
