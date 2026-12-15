import {
  Body,
  Controller,
  Get,
  Param,
  ParseEnumPipe,
  ParseUUIDPipe,
  Patch,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Role } from '@prisma/client';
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
import { QueryUsersDto } from './dto/query-users.dto.js';
import { UpdateRolePermissionsDto } from './dto/update-role-permissions.dto.js';
import { UpdateUserRoleDto } from './dto/update-user-role.dto.js';
import { UpdateUserStatusDto } from './dto/update-user-status.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersService } from './users.service.js';

@ApiTags('Users & Roles')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ------------------------------------------------------------
  // MARK: List Users
  // ------------------------------------------------------------
  @Get()
  @RequirePermissions(Permission.USERS_READ)
  @ApiOperation({
    summary: 'View all registered users with search & filters',
  })
  @ApiResponse({ status: 200, description: 'List of users' })
  findAll(@Query() query: QueryUsersDto) {
    return this.usersService.findAll(query);
  }

  // ------------------------------------------------------------
  // MARK: List Roles
  // ------------------------------------------------------------
  @Get('roles')
  @RequirePermissions(Permission.ROLES_READ)
  @ApiOperation({
    summary: 'List all roles with their responsibilities and permissions',
  })
  @ApiResponse({ status: 200, description: 'List of role definitions' })
  getRoles() {
    return this.usersService.getRoles();
  }

  // ------------------------------------------------------------
  // MARK: List Permission Catalog
  // ------------------------------------------------------------
  @Get('permissions')
  @RequirePermissions(Permission.ROLES_READ)
  @ApiOperation({ summary: 'List all permission keys available to grant' })
  @ApiResponse({ status: 200, description: 'Permission catalog' })
  listPermissions() {
    return this.usersService.listPermissions();
  }

  // ------------------------------------------------------------
  // MARK: Update Role Permissions
  // ------------------------------------------------------------
  @Put('roles/:role/permissions')
  @RequirePermissions(Permission.ROLES_MANAGE)
  @ApiOperation({
    summary: 'Replace the set of permissions granted to a role',
  })
  @ApiResponse({ status: 200, description: 'Role permissions updated' })
  @ApiResponse({ status: 400, description: 'Unknown permission key' })
  @ApiResponse({ status: 403, description: 'Role permissions are locked' })
  updateRolePermissions(
    @Param('role', new ParseEnumPipe(Role)) role: Role,
    @Body() dto: UpdateRolePermissionsDto,
  ) {
    return this.usersService.updateRolePermissions(role, dto);
  }

  // ------------------------------------------------------------
  // MARK: Get User Details
  // ------------------------------------------------------------
  @Get(':id')
  @RequirePermissions(Permission.USERS_READ)
  @ApiOperation({ summary: 'View user details by ID' })
  @ApiResponse({ status: 200, description: 'User details' })
  @ApiResponse({ status: 404, description: 'User not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.findOne(id);
  }

  // ------------------------------------------------------------
  // MARK: Update User
  // ------------------------------------------------------------
  @Patch(':id')
  @RequirePermissions(Permission.USERS_MANAGE)
  @ApiOperation({
    summary: 'Update user name, role, or department assignment',
  })
  @ApiResponse({ status: 200, description: 'User updated' })
  @ApiResponse({ status: 404, description: 'User not found' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.update(id, dto);
  }

  // ------------------------------------------------------------
  // MARK: Assign Role
  // ------------------------------------------------------------
  @Patch(':id/role')
  @RequirePermissions(Permission.ROLES_MANAGE)
  @ApiOperation({ summary: 'Assign a role to a user' })
  @ApiResponse({ status: 200, description: 'User role updated' })
  @ApiResponse({ status: 404, description: 'User not found' })
  updateRole(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateUserRoleDto,
  ) {
    return this.usersService.updateRole(id, dto);
  }

  // ------------------------------------------------------------
  // MARK: Activate / Deactivate User
  // ------------------------------------------------------------
  @Patch(':id/status')
  @RequirePermissions(Permission.USERS_MANAGE)
  @ApiOperation({ summary: 'Activate or deactivate a user account' })
  @ApiResponse({ status: 200, description: 'User status updated' })
  @ApiResponse({ status: 404, description: 'User not found' })
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateUserStatusDto,
  ) {
    return this.usersService.updateStatus(id, dto);
  }
}
