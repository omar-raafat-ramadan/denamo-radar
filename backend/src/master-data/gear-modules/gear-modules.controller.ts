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
import { CreateGearModuleDto } from './dto/create-gear-module.dto.js';
import { QueryGearModulesDto } from './dto/query-gear-modules.dto.js';
import { UpdateGearModuleDto } from './dto/update-gear-module.dto.js';
import { GearModulesService } from './gear-modules.service.js';

@ApiTags('Master Data - Gear Modules')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AuthorizationGuard)
@Controller('gear-modules')
export class GearModulesController {
  constructor(private readonly gearModulesService: GearModulesService) {}

  // ------------------------------------------------------------
  // MARK: List Gear Modules
  // ------------------------------------------------------------
  @Get()
  @RequirePermission(Permission.MASTER_DATA_READ)
  @ApiOperation({ summary: 'List available Gear modules for request forms' })
  @ApiResponse({ status: 200, description: 'List of Gear modules' })
  findAll(@Query() query: QueryGearModulesDto) {
    return this.gearModulesService.findAll(query.includeInactive ?? false);
  }

  // ------------------------------------------------------------
  // MARK: Create Gear Module
  // ------------------------------------------------------------
  @Post()
  @RequirePermission(Permission.MASTER_DATA_MANAGE)
  @ApiOperation({ summary: 'Create a new Gear module' })
  @ApiResponse({ status: 201, description: 'Gear module created' })
  @ApiResponse({ status: 409, description: 'Gear module already exists' })
  create(@Body() dto: CreateGearModuleDto) {
    return this.gearModulesService.create(dto);
  }

  // ------------------------------------------------------------
  // MARK: Update Gear Module
  // ------------------------------------------------------------
  @Patch(':id')
  @RequirePermission(Permission.MASTER_DATA_MANAGE)
  @ApiOperation({ summary: 'Update a Gear module' })
  @ApiResponse({ status: 200, description: 'Gear module updated' })
  @ApiResponse({ status: 404, description: 'Gear module not found' })
  @ApiResponse({ status: 409, description: 'Gear module name already exists' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateGearModuleDto,
  ) {
    return this.gearModulesService.update(id, dto);
  }
}
