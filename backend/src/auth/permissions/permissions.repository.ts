import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class PermissionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAllPermissions() {
    return this.prisma.permission.findMany({
      orderBy: { key: 'asc' },
      select: { id: true, key: true, description: true },
    });
  }

  findGrantsForRole(role: Role) {
    return this.prisma.rolePermission.findMany({
      where: { role },
      select: { permission: { select: { key: true } } },
    });
  }

  findAllGrants() {
    return this.prisma.rolePermission.findMany({
      select: {
        role: true,
        permission: { select: { key: true } },
      },
    });
  }

  findPermissionsByKeys(keys: string[]) {
    return this.prisma.permission.findMany({
      where: { key: { in: keys } },
      select: { id: true, key: true },
    });
  }

  replaceRoleGrants(role: Role, permissionIds: string[]) {
    return this.prisma.$transaction([
      this.prisma.rolePermission.deleteMany({ where: { role } }),
      this.prisma.rolePermission.createMany({
        data: permissionIds.map((permissionId) => ({ role, permissionId })),
      }),
    ]);
  }
}
