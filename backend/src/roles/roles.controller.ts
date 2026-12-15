import {
  Body,
  Controller,
  Get,
  Param,
  ParseEnumPipe,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthorizationGuard, Can } from '@nestjs/authorization';
import { Role } from '@prisma/client';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { PermissionPolicy } from '../auth/permissions/permission.policy.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { UpdateRolePermissionsDto } from './dto/update-role-permissions.dto.js';
import { RolesService } from './roles.service.js';

@ApiTags('Roles')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AuthorizationGuard)
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  // ------------------------------------------------------------
  // MARK: List Roles
  // ------------------------------------------------------------
  @Get()
  @Can(PermissionPolicy, 'has', () => [Permission.ROLES_READ] as const)
  @ApiOperation({
    summary: 'List all roles with their responsibilities and permissions',
  })
  @ApiResponse({ status: 200, description: 'List of roles' })
  getRoles() {
    return this.rolesService.getRoles();
  }

  // ------------------------------------------------------------
  // MARK: List Permission Catalog
  // ------------------------------------------------------------
  @Get('permissions')
  @Can(PermissionPolicy, 'has', () => [Permission.ROLES_READ] as const)
  @ApiOperation({ summary: 'List all permission keys available to grant' })
  @ApiResponse({ status: 200, description: 'Permission catalog' })
  listPermissions() {
    return this.rolesService.listPermissions();
  }

  // ------------------------------------------------------------
  // MARK: Update Role Permissions
  // ------------------------------------------------------------
  @Put(':role/permissions')
  @Can(PermissionPolicy, 'has', () => [Permission.ROLES_MANAGE] as const)
  @ApiOperation({ summary: 'Replace the set of permissions granted to a role' })
  @ApiResponse({ status: 200, description: 'Role permissions updated' })
  @ApiResponse({ status: 400, description: 'Unknown permission key' })
  @ApiResponse({ status: 403, description: 'Role permissions are locked' })
  updateRolePermissions(
    @Param('role', new ParseEnumPipe(Role)) role: Role,
    @Body() dto: UpdateRolePermissionsDto,
  ) {
    return this.rolesService.updateRolePermissions(role, dto);
  }
}
