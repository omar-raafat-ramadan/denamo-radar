import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class PermissionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ------------------------------------------------------------
  // MARK: Find All Permissions
  // ------------------------------------------------------------
  findAllPermissions() {
    return this.prisma.permission.findMany({
      orderBy: { key: 'asc' },
      select: { id: true, key: true, description: true },
    });
  }

  // ------------------------------------------------------------
  // MARK: Find Grants For Role
  // ------------------------------------------------------------
  findGrantsForRole(role: Role) {
    return this.prisma.rolePermission.findMany({
      where: { role },
      select: { permission: { select: { key: true } } },
    });
  }

  // ------------------------------------------------------------
  // MARK: Find Grants For Roles (Batch)
  // ------------------------------------------------------------
  findGrantsForRoles(roles: Role[]) {
    return this.prisma.rolePermission.findMany({
      where: { role: { in: roles } },
      select: {
        role: true,
        permission: { select: { key: true } },
      },
    });
  }

  // ------------------------------------------------------------
  // MARK: Find All Grants
  // ------------------------------------------------------------
  findAllGrants() {
    return this.prisma.rolePermission.findMany({
      select: {
        role: true,
        permission: { select: { key: true } },
      },
    });
  }

  // ------------------------------------------------------------
  // MARK: Find Permissions By Keys
  // ------------------------------------------------------------
  findPermissionsByKeys(keys: string[]) {
    return this.prisma.permission.findMany({
      where: { key: { in: keys } },
      select: { id: true, key: true },
    });
  }

  // ------------------------------------------------------------
  // MARK: Count Headed Departments For User
  // ------------------------------------------------------------
  countHeadedDepartments(userId: string) {
    return this.prisma.department.count({
      where: { hodId: userId },
    });
  }

  // ------------------------------------------------------------
  // MARK: Replace Role Grants
  // ------------------------------------------------------------
  replaceRoleGrants(role: Role, permissionIds: string[]) {
    return this.prisma.$transaction([
      this.prisma.rolePermission.deleteMany({ where: { role } }),
      this.prisma.rolePermission.createMany({
        data: permissionIds.map((permissionId) => ({ role, permissionId })),
      }),
    ]);
  }
}
