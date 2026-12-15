import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthorizationGuard } from '@nestjs/authorization';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { RequirePermission } from '../../auth/permissions/permission.policy.js';
import { Permission } from '../../auth/permissions/permissions.constants.js';
import { CreateReasonDto } from './dto/create-reason.dto.js';
import { QueryReasonsDto } from './dto/query-reasons.dto.js';
import { UpdateReasonDto } from './dto/update-reason.dto.js';
import { ReasonsService } from './reasons.service.js';

@ApiTags('Master Data - Reasons')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AuthorizationGuard)
@Controller('reasons')
export class ReasonsController {
  constructor(private readonly reasonsService: ReasonsService) {}

  // ------------------------------------------------------------
  // MARK: List Reasons
  // ------------------------------------------------------------
  @Get()
  @RequirePermission(Permission.MASTER_DATA_READ)
  @ApiOperation({
    summary:
      'List rejection and decline reasons, optionally filtered by decision type',
  })
  @ApiResponse({ status: 200, description: 'List of reasons' })
  findAll(@Query() query: QueryReasonsDto) {
    return this.reasonsService.findAll({
      type: query.type,
      includeInactive: query.includeInactive ?? false,
    });
  }

  // ------------------------------------------------------------
  // MARK: Create Reason
  // ------------------------------------------------------------
  @Post()
  @RequirePermission(Permission.MASTER_DATA_MANAGE)
  @ApiOperation({ summary: 'Create a new rejection or decline reason' })
  @ApiResponse({ status: 201, description: 'Reason created' })
  @ApiResponse({
    status: 409,
    description: 'Reason already exists for this type',
  })
  create(@Body() dto: CreateReasonDto) {
    return this.reasonsService.create(dto);
  }

  // ------------------------------------------------------------
  // MARK: Update Reason
  // ------------------------------------------------------------
  @Patch(':id')
  @RequirePermission(Permission.MASTER_DATA_MANAGE)
  @ApiOperation({ summary: 'Update an existing rejection or decline reason' })
  @ApiResponse({ status: 200, description: 'Reason updated' })
  @ApiResponse({ status: 404, description: 'Reason not found' })
  @ApiResponse({
    status: 409,
    description: 'Reason already exists for this type',
  })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateReasonDto,
  ) {
    return this.reasonsService.update(id, dto);
  }
}
