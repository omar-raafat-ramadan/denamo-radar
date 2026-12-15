import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Role } from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import {
  LOCKED_ROLES,
  Permission,
  ROLE_METADATA,
} from './permissions.constants.js';
import { PermissionsRepository } from './permissions.repository.js';

@Injectable()
export class PermissionsService {
  constructor(
    private readonly permissionsRepository: PermissionsRepository,
    private readonly i18n: I18nService,
  ) {}

  // ------------------------------------------------------------
  // MARK: Effective Permissions
  // ------------------------------------------------------------
  // Read on every guarded request so changes apply immediately and work
  // across multiple app instances. The query is indexed on role.
  async getPermissionsForRole(role: Role): Promise<Permission[]> {
    if (LOCKED_ROLES.includes(role)) return Object.values(Permission);

    const grants = await this.permissionsRepository.findGrantsForRole(role);
    return grants.map((grant) => grant.permission.key as Permission);
  }

  // ------------------------------------------------------------
  // MARK: Effective Permissions For User (Role + Assigned HOD)
  // ------------------------------------------------------------
  // A user linked as HOD for one or more departments (via Users Management)
  // automatically receives department visibility and business approval rights
  // for those departments, regardless of their base role.
  async getPermissionsForUser(
    userId: string,
    role: Role,
  ): Promise<Permission[]> {
    const base = await this.getPermissionsForRole(role);
    if (LOCKED_ROLES.includes(role)) return base;

    const headedCount =
      typeof this.permissionsRepository.countHeadedDepartments === 'function'
        ? await this.permissionsRepository.countHeadedDepartments(userId)
        : 0;

    if (headedCount <= 0) return base;

    const effective = new Set<Permission>(base);
    effective.add(Permission.REQUESTS_READ_DEPARTMENT);
    effective.add(Permission.REQUESTS_APPROVE_BUSINESS);
    return [...effective];
  }

  // ------------------------------------------------------------
  // MARK: Batch Effective Permissions By Roles
  // ------------------------------------------------------------
  // Loads permissions for a set of roles in a single DB query to avoid N+1
  // queries when attaching permissions to user lists.
  async getPermissionsMapForRoles(
    roles: Role[],
  ): Promise<Map<Role, Permission[]>> {
    const result = new Map<Role, Permission[]>();
    const uniqueRoles = [...new Set(roles)];
    const dbRoles: Role[] = [];

    for (const role of uniqueRoles) {
      if (LOCKED_ROLES.includes(role)) {
        result.set(role, Object.values(Permission));
      } else {
        result.set(role, []);
        dbRoles.push(role);
      }
    }

    if (dbRoles.length > 0) {
      const grants =
        await this.permissionsRepository.findGrantsForRoles(dbRoles);
      for (const grant of grants) {
        result.get(grant.role)?.push(grant.permission.key as Permission);
      }
    }

    return result;
  }

  // ------------------------------------------------------------
  // MARK: Permission Catalog
  // ------------------------------------------------------------
  listPermissions() {
    return this.permissionsRepository.findAllPermissions();
  }

  // ------------------------------------------------------------
  // MARK: Roles With Permissions
  // ------------------------------------------------------------
  async getRoles() {
    const grants = await this.permissionsRepository.findAllGrants();

    return Object.values(ROLE_METADATA).map((meta) => {
      const permissions = LOCKED_ROLES.includes(meta.role)
        ? Object.values(Permission)
        : grants
            .filter((grant) => grant.role === meta.role)
            .map((grant) => grant.permission.key as Permission);

      return { ...meta, permissions };
    });
  }

  // ------------------------------------------------------------
  // MARK: Set Role Permissions
  // ------------------------------------------------------------
  async setRolePermissions(role: Role, keys: Permission[]) {
    if (LOCKED_ROLES.includes(role)) {
      throw new ForbiddenException(
        this.i18n.t('errors.lockedRolePermissions'),
      );
    }

    const uniqueKeys = [...new Set(keys)];
    const found = await this.permissionsRepository.findPermissionsByKeys(
      uniqueKeys,
    );

    if (found.length !== uniqueKeys.length) {
      throw new BadRequestException(this.i18n.t('errors.unknownPermission'));
    }

    await this.permissionsRepository.replaceRoleGrants(
      role,
      found.map((permission) => permission.id),
    );

    return {
      message: this.i18n.t('messages.rolePermissionsUpdated'),
      role,
      permissions: uniqueKeys,
    };
  }
}
