import { PrismaClient, Role } from '@prisma/client';
import {
  DEFAULT_ROLE_PERMISSIONS,
  Permission,
} from './permissions.constants.js';

// ------------------------------------------------------------
// MARK: Seed Permission Catalog
// ------------------------------------------------------------
// Syncs the permission catalog from code into the database. Safe to re-run:
// new keys are added, existing rows are left untouched.
export async function seedPermissionCatalog(prisma: PrismaClient): Promise<void> {
  for (const key of Object.values(Permission)) {
    await prisma.permission.upsert({
      where: { key },
      update: {},
      create: { key },
    });
  }
}

// ------------------------------------------------------------
// MARK: Seed Default Role Permissions
// ------------------------------------------------------------
// Grants the default permissions to each role. Uses skipDuplicates so it
// never re-grants a permission an admin has already removed, and only adds
// grants that are missing (for example, a newly introduced permission).
export async function seedRolePermissions(prisma: PrismaClient): Promise<void> {
  const permissions = await prisma.permission.findMany({
    select: { id: true, key: true },
  });
  const idByKey = new Map(permissions.map((p) => [p.key, p.id]));

  for (const role of Object.values(Role)) {
    const data = DEFAULT_ROLE_PERMISSIONS[role]
      .map((key) => idByKey.get(key))
      .filter((id): id is string => Boolean(id))
      .map((permissionId) => ({ role, permissionId }));

    if (data.length === 0) continue;

    await prisma.rolePermission.createMany({ data, skipDuplicates: true });
  }
}
