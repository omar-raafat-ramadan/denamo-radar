import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthorizationGuard } from '@nestjs/authorization';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RequirePermission } from '../auth/permissions/permission.policy.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { DepartmentsService } from './departments.service.js';
import { AssignHodDto } from './dto/assign-hod.dto.js';
import { CreateDepartmentDto } from './dto/create-department.dto.js';
import { UpdateDepartmentDto } from './dto/update-department.dto.js';

@ApiTags('Departments')
@Controller('departments')
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  // ------------------------------------------------------------
  // MARK: List Departments (Public — also used during registration)
  // ------------------------------------------------------------
  @Get()
  @ApiOperation({
    summary:
      'List all departments and their assigned HOD (available during registration)',
  })
  @ApiResponse({ status: 200, description: 'List of departments' })
  findAll() {
    return this.departmentsService.findAll();
  }

  // ------------------------------------------------------------
  // MARK: Create Department
  // ------------------------------------------------------------
  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AuthorizationGuard)
  @RequirePermission(Permission.DEPARTMENTS_MANAGE)
  @ApiOperation({ summary: 'Create a new department' })
  @ApiResponse({ status: 201, description: 'Department created' })
  @ApiResponse({ status: 409, description: 'Department already exists' })
  create(@Body() dto: CreateDepartmentDto) {
    return this.departmentsService.create(dto);
  }

  // ------------------------------------------------------------
  // MARK: Update Department
  // ------------------------------------------------------------
  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AuthorizationGuard)
  @RequirePermission(Permission.DEPARTMENTS_MANAGE)
  @ApiOperation({ summary: 'Update department name and/or assigned HOD' })
  @ApiResponse({ status: 200, description: 'Department updated' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  @ApiResponse({ status: 409, description: 'Department name already exists' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateDepartmentDto,
  ) {
    return this.departmentsService.update(id, dto);
  }

  // ------------------------------------------------------------
  // MARK: Assign HOD
  // ------------------------------------------------------------
  @Patch(':id/hod')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AuthorizationGuard)
  @RequirePermission(Permission.DEPARTMENTS_MANAGE)
  @ApiOperation({
    summary: 'Assign (or unassign) an existing user as HOD for a department',
  })
  @ApiResponse({ status: 200, description: 'Department HOD updated' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  assignHod(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AssignHodDto,
  ) {
    return this.departmentsService.assignHod(id, dto);
  }

  // ------------------------------------------------------------
  // MARK: List Departments By HOD
  // ------------------------------------------------------------
  @Get('hod/:userId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AuthorizationGuard)
  @RequirePermission(Permission.DEPARTMENTS_READ)
  @ApiOperation({ summary: 'List all departments managed by a specific HOD' })
  @ApiResponse({ status: 200, description: 'List of departments for HOD' })
  @ApiResponse({ status: 404, description: 'User not found' })
  findByHod(@Param('userId', ParseUUIDPipe) userId: string) {
    return this.departmentsService.findByHod(userId);
  }

  // ------------------------------------------------------------
  // MARK: Get Department Details
  // ------------------------------------------------------------
  @Get(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AuthorizationGuard)
  @RequirePermission(Permission.DEPARTMENTS_READ)
  @ApiOperation({ summary: 'Get department details including HOD and members' })
  @ApiResponse({ status: 200, description: 'Department details' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.departmentsService.findOne(id);
  }
}
