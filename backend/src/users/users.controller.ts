import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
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
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { PermissionPolicy } from '../auth/permissions/permission.policy.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { QueryUsersDto } from './dto/query-users.dto.js';
import { UpdateUserRoleDto } from './dto/update-user-role.dto.js';
import { UpdateUserStatusDto } from './dto/update-user-status.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersService } from './users.service.js';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AuthorizationGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ------------------------------------------------------------
  // MARK: List Users
  // ------------------------------------------------------------
  @Get()
  @Can(PermissionPolicy, 'has', () => [Permission.USERS_READ] as const)
  @ApiOperation({
    summary: 'View all registered users with search & filters',
  })
  @ApiResponse({ status: 200, description: 'List of users' })
  findAll(@Query() query: QueryUsersDto) {
    return this.usersService.findAll(query);
  }

  // ------------------------------------------------------------
  // MARK: Get User Details
  // ------------------------------------------------------------
  @Get(':id')
  @Can(PermissionPolicy, 'has', () => [Permission.USERS_READ] as const)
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
  @Can(PermissionPolicy, 'has', () => [Permission.USERS_MANAGE] as const)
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
  @Can(PermissionPolicy, 'has', () => [Permission.ROLES_MANAGE] as const)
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
  @Can(PermissionPolicy, 'has', () => [Permission.USERS_MANAGE] as const)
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
