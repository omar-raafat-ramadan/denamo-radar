import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  AffectedDepartmentOption,
  BusinessImpact,
  RequestType,
} from '@prisma/client';
import {
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class CreateRequestDto {
  // ------------------------------------------------------------
  // MARK: Request Type & Submission Mode
  // ------------------------------------------------------------
  @ApiProperty({
    enum: RequestType,
    example: RequestType.DEFECT,
    description: 'Type of request: DEFECT or FEATURE',
  })
  @IsEnum(RequestType)
  type!: RequestType;

  @ApiPropertyOptional({
    example: false,
    default: false,
    description:
      'Set true to submit immediately; false (default) saves as a draft (US-018)',
  })
  @IsOptional()
  @IsBoolean()
  submit?: boolean;

  // ------------------------------------------------------------
  // MARK: Common Request Fields
  // ------------------------------------------------------------
  @ApiPropertyOptional({
    example: 'a3b4c5d6-e7f8-9012-3456-7890abcdef12',
    description: 'Selected Gear module ID (required on submit)',
  })
  @IsOptional()
  @IsUUID()
  gearModuleId?: string;

  @ApiPropertyOptional({
    example: 'Custom Reporting Tool',
    description: 'Required when the selected Gear module is Other',
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  gearModuleOther?: string;

  @ApiPropertyOptional({
    example: 'Order total miscalculates VAT on split shipments',
    description: 'Request title (required on submit)',
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  title?: string;

  @ApiPropertyOptional({
    enum: BusinessImpact,
    example: BusinessImpact.HIGH,
    description: 'Business impact (required on submit)',
  })
  @IsOptional()
  @IsEnum(BusinessImpact)
  businessImpact?: BusinessImpact;

  @ApiPropertyOptional({
    example: 'ORD-2026-9912',
    description: 'Optional related record ID',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  relatedRecordId?: string;

  @ApiPropertyOptional({
    example: 'Happens mainly on bulk B2B invoices.',
    description: 'Optional additional notes / details',
  })
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  additionalNotes?: string;

  // ------------------------------------------------------------
  // MARK: Defect-Specific Fields (US-016)
  // ------------------------------------------------------------
  @ApiPropertyOptional({ example: 'Orders > Invoice Details' })
  @IsOptional()
  @IsString()
  @MaxLength(250)
  affectedScreen?: string;

  @ApiPropertyOptional({ example: '1. Open order\n2. Split shipment\n3. View invoice' })
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  stepsToReproduce?: string;

  @ApiPropertyOptional({ example: 'VAT is doubled on the second shipment' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  actualResult?: string;

  @ApiPropertyOptional({ example: 'VAT should be calculated once per line item' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  expectedResult?: string;

  @ApiPropertyOptional({ example: 'Always' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  issueFrequency?: string;

  @ApiPropertyOptional({ example: 'All Finance & Fulfilment operators' })
  @IsOptional()
  @IsString()
  @MaxLength(250)
  whoIsAffected?: string;

  @ApiPropertyOptional({ example: 'Chrome 131 / Windows 11' })
  @IsOptional()
  @IsString()
  @MaxLength(250)
  deviceBrowser?: string;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  workaroundAvailable?: boolean;

  @ApiPropertyOptional({
    example: 'Manually recalculate VAT in Finance sheet before posting',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  workaroundDescription?: string;

  // ------------------------------------------------------------
  // MARK: Feature-Specific Fields (US-017)
  // ------------------------------------------------------------
  @ApiPropertyOptional({
    example: 'Sales reps manually export CSVs to check customer credit limits',
  })
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  currentProcessPainPoint?: string;

  @ApiPropertyOptional({
    example: 'Display real-time credit limit warning directly on the order screen',
  })
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  requestedFunctionality?: string;

  @ApiPropertyOptional({
    example: 'Reduce order approval delays by 40% and prevent credit overruns',
  })
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  expectedBusinessOutcome?: string;

  @ApiPropertyOptional({
    enum: AffectedDepartmentOption,
    isArray: true,
    example: [
      AffectedDepartmentOption.COMMERCIAL,
      AffectedDepartmentOption.FINANCE,
    ],
  })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsEnum(AffectedDepartmentOption, { each: true })
  affectedDepartments?: AffectedDepartmentOption[];

  @ApiPropertyOptional({
    example: 'Customer Support',
    description: 'Optional specification when OTHER is selected in affectedDepartments',
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  affectedDepartmentsOther?: string;

  @ApiPropertyOptional({
    example: '2027-02-01T00:00:00.000Z',
    description: 'Preferred delivery date (non-binding target)',
  })
  @IsOptional()
  @IsDateString()
  preferredDeliveryDate?: string;

  @ApiPropertyOptional({
    example: 'Aligned with Q1 commercial campaign launch',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  businessDeadlineReason?: string;
}
