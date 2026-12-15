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
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RequirePermissions } from '../auth/decorators/permissions.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { PermissionsGuard } from '../auth/guards/permissions.guard.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { DepartmentsService } from './departments.service.js';
import { AssignHodDto } from './dto/assign-hod.dto.js';
import { CreateDepartmentDto } from './dto/create-department.dto.js';

@ApiTags('Departments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('departments')
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  // ------------------------------------------------------------
  // MARK: List Departments
  // ------------------------------------------------------------
  @Get()
  @RequirePermissions(Permission.DEPARTMENTS_READ)
  @ApiOperation({ summary: 'List all departments and their assigned HOD' })
  @ApiResponse({ status: 200, description: 'List of departments' })
  findAll() {
    return this.departmentsService.findAll();
  }

  // ------------------------------------------------------------
  // MARK: Create Department
  // ------------------------------------------------------------
  @Post()
  @RequirePermissions(Permission.DEPARTMENTS_MANAGE)
  @ApiOperation({ summary: 'Create a new department' })
  @ApiResponse({ status: 201, description: 'Department created' })
  @ApiResponse({ status: 409, description: 'Department already exists' })
  create(@Body() dto: CreateDepartmentDto) {
    return this.departmentsService.create(dto);
  }

  // ------------------------------------------------------------
  // MARK: Assign HOD
  // ------------------------------------------------------------
  @Patch(':id/hod')
  @RequirePermissions(Permission.DEPARTMENTS_MANAGE)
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
  @RequirePermissions(Permission.DEPARTMENTS_READ)
  @ApiOperation({ summary: 'List all departments managed by a specific HOD' })
  @ApiResponse({ status: 200, description: 'List of departments for HOD' })
  @ApiResponse({ status: 404, description: 'User not found' })
  findByHod(@Param('userId', ParseUUIDPipe) userId: string) {
    return this.departmentsService.findByHod(userId);
  }
}
