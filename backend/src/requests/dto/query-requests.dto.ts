import { ApiPropertyOptional } from '@nestjs/swagger';
import { RequestStatus, RequestType } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
} from 'class-validator';

export class QueryRequestsDto {
  // ------------------------------------------------------------
  // MARK: Filters (US-021)
  // ------------------------------------------------------------
  @ApiPropertyOptional({ enum: RequestStatus })
  @IsOptional()
  @IsEnum(RequestStatus)
  status?: RequestStatus;

  @ApiPropertyOptional({ enum: RequestType })
  @IsOptional()
  @IsEnum(RequestType)
  type?: RequestType;

  @ApiPropertyOptional({ description: 'Filter by Gear module ID' })
  @IsOptional()
  @IsUUID()
  gearModuleId?: string;

  @ApiPropertyOptional({ description: 'Search by tracking ID or title' })
  @IsOptional()
  @IsString()
  search?: string;

  // ------------------------------------------------------------
  // MARK: Pagination
  // ------------------------------------------------------------
  @ApiPropertyOptional({ example: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ example: 20, default: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}
