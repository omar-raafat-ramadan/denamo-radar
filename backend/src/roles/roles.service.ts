import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PermissionsService } from '../auth/permissions/permissions.service.js';
import { UpdateRolePermissionsDto } from './dto/update-role-permissions.dto.js';

@Injectable()
export class RolesService {
  constructor(private readonly permissionsService: PermissionsService) {}

  // ------------------------------------------------------------
  // MARK: List Roles
  // ------------------------------------------------------------
  getRoles() {
    return this.permissionsService.getRoles();
  }

  // ------------------------------------------------------------
  // MARK: List Permission Catalog
  // ------------------------------------------------------------
  listPermissions() {
    return this.permissionsService.listPermissions();
  }

  // ------------------------------------------------------------
  // MARK: Update Role Permissions
  // ------------------------------------------------------------
  updateRolePermissions(role: Role, dto: UpdateRolePermissionsDto) {
    return this.permissionsService.setRolePermissions(role, dto.permissions);
  }
}
