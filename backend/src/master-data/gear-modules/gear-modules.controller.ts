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
import { AuthorizationGuard, Can } from '@nestjs/authorization';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { PermissionPolicy } from '../../auth/permissions/permission.policy.js';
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

  @Get()
  @Can(PermissionPolicy, 'has', () => [Permission.MASTER_DATA_READ] as const)
  @ApiOperation({ summary: 'List available Gear modules for request forms' })
  @ApiResponse({ status: 200, description: 'List of Gear modules' })
  findAll(@Query() query: QueryGearModulesDto) {
    return this.gearModulesService.findAll(query.includeInactive ?? false);
  }

  @Post()
  @Can(PermissionPolicy, 'has', () => [Permission.MASTER_DATA_MANAGE] as const)
  @ApiOperation({ summary: 'Create a new Gear module' })
  @ApiResponse({ status: 201, description: 'Gear module created' })
  @ApiResponse({ status: 409, description: 'Gear module already exists' })
  create(@Body() dto: CreateGearModuleDto) {
    return this.gearModulesService.create(dto);
  }

  @Patch(':id')
  @Can(PermissionPolicy, 'has', () => [Permission.MASTER_DATA_MANAGE] as const)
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
