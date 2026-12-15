import { Role } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Permission, ROLE_METADATA } from '../auth/permissions/permissions.constants.js';
import { RolesService } from './roles.service.js';

describe('RolesService (roles & permission catalog)', () => {
  let service: RolesService;
  let permissionsService: {
    getRoles: ReturnType<typeof vi.fn>;
    listPermissions: ReturnType<typeof vi.fn>;
    setRolePermissions: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    permissionsService = {
      getRoles: vi.fn().mockResolvedValue(
        Object.values(ROLE_METADATA).map((meta) => ({
          ...meta,
          permissions: [],
        })),
      ),
      listPermissions: vi.fn().mockResolvedValue([{ key: Permission.USERS_READ }]),
      setRolePermissions: vi.fn().mockResolvedValue({ role: Role.REQUESTER }),
    };

    service = new RolesService(permissionsService as never);
  });

  it('lists all 9 roles with their permissions', async () => {
    const roles = await service.getRoles();

    expect(roles).toHaveLength(9);
    expect(roles.find((r) => r.role === Role.REQUESTER)?.label).toBe('Requester');
  });

  it('lists the permission catalog', async () => {
    const catalog = await service.listPermissions();

    expect(catalog).toEqual([{ key: Permission.USERS_READ }]);
  });

  it('delegates role permission updates to the permissions service', async () => {
    await service.updateRolePermissions(Role.REQUESTER, {
      permissions: [Permission.REQUESTS_CREATE],
    });

    expect(permissionsService.setRolePermissions).toHaveBeenCalledWith(
      Role.REQUESTER,
      [Permission.REQUESTS_CREATE],
    );
  });
});
