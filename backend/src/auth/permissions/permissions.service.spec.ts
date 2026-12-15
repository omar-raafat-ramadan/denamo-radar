import { ForbiddenException, BadRequestException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Permission } from './permissions.constants.js';
import { PermissionsService } from './permissions.service.js';

describe('PermissionsService (user → role → permissions)', () => {
  let service: PermissionsService;
  let repository: {
    findAllPermissions: ReturnType<typeof vi.fn>;
    findGrantsForRole: ReturnType<typeof vi.fn>;
    findGrantsForRoles: ReturnType<typeof vi.fn>;
    findAllGrants: ReturnType<typeof vi.fn>;
    findPermissionsByKeys: ReturnType<typeof vi.fn>;
    countHeadedDepartments: ReturnType<typeof vi.fn>;
    replaceRoleGrants: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    repository = {
      findAllPermissions: vi.fn(),
      findGrantsForRole: vi.fn(),
      findGrantsForRoles: vi.fn(),
      findAllGrants: vi.fn(),
      findPermissionsByKeys: vi.fn(),
      countHeadedDepartments: vi.fn().mockResolvedValue(0),
      replaceRoleGrants: vi.fn().mockResolvedValue(undefined),
    };

    service = new PermissionsService(
      repository as never,
      { t: vi.fn((key: string) => key) } as never,
    );
  });

  it('resolves a role to the permissions granted in the database', async () => {
    repository.findGrantsForRole.mockResolvedValue([
      { permission: { key: Permission.REQUESTS_CREATE } },
      { permission: { key: Permission.REQUESTS_READ_OWN } },
    ]);

    const result = await service.getPermissionsForRole(Role.REQUESTER);

    expect(repository.findGrantsForRole).toHaveBeenCalledWith(Role.REQUESTER);
    expect(result).toEqual([
      Permission.REQUESTS_CREATE,
      Permission.REQUESTS_READ_OWN,
    ]);
  });

  it('always gives the ADMIN role every permission, without a database lookup', async () => {
    const result = await service.getPermissionsForRole(Role.ADMIN);

    expect(result).toEqual(Object.values(Permission));
    expect(repository.findGrantsForRole).not.toHaveBeenCalled();
  });

  it('batches role permission lookups into a single query', async () => {
    repository.findGrantsForRoles.mockResolvedValue([
      { role: Role.REQUESTER, permission: { key: Permission.REQUESTS_CREATE } },
    ]);

    const map = await service.getPermissionsMapForRoles([
      Role.ADMIN,
      Role.REQUESTER,
      Role.REQUESTER,
    ]);

    expect(repository.findGrantsForRoles).toHaveBeenCalledTimes(1);
    expect(repository.findGrantsForRoles).toHaveBeenCalledWith([Role.REQUESTER]);
    expect(map.get(Role.ADMIN)).toEqual(Object.values(Permission));
    expect(map.get(Role.REQUESTER)).toEqual([Permission.REQUESTS_CREATE]);
  });

  it('replaces a role grants with the given permission keys', async () => {
    repository.findPermissionsByKeys.mockResolvedValue([
      { id: 'p-1', key: Permission.REQUESTS_CREATE },
      { id: 'p-2', key: Permission.REQUESTS_READ_OWN },
    ]);

    await service.setRolePermissions(Role.REQUESTER, [
      Permission.REQUESTS_CREATE,
      Permission.REQUESTS_READ_OWN,
    ]);

    expect(repository.replaceRoleGrants).toHaveBeenCalledWith(Role.REQUESTER, [
      'p-1',
      'p-2',
    ]);
  });

  it('rejects changing the ADMIN role permissions', async () => {
    await expect(
      service.setRolePermissions(Role.ADMIN, [Permission.REQUESTS_CREATE]),
    ).rejects.toThrow(ForbiddenException);

    expect(repository.replaceRoleGrants).not.toHaveBeenCalled();
  });

  it('rejects unknown permission keys without changing grants', async () => {
    repository.findPermissionsByKeys.mockResolvedValue([
      { id: 'p-1', key: Permission.REQUESTS_CREATE },
    ]);

    await expect(
      service.setRolePermissions(Role.REQUESTER, [
        Permission.REQUESTS_CREATE,
        Permission.REQUESTS_UAT,
      ]),
    ).rejects.toThrow(BadRequestException);

    expect(repository.replaceRoleGrants).not.toHaveBeenCalled();
  });

  it('grants department read and business approval permissions to users linked as HOD of 1+ departments', async () => {
    repository.findGrantsForRole.mockResolvedValue([
      { permission: { key: Permission.REQUESTS_CREATE } },
      { permission: { key: Permission.REQUESTS_READ_OWN } },
    ]);
    repository.countHeadedDepartments.mockResolvedValue(2);

    const result = await service.getPermissionsForUser(
      'user-hod',
      Role.REQUESTER,
    );

    expect(result).toContain(Permission.REQUESTS_READ_DEPARTMENT);
    expect(result).toContain(Permission.REQUESTS_APPROVE_BUSINESS);
  });

  it('does not add HOD permissions when user heads no departments', async () => {
    repository.findGrantsForRole.mockResolvedValue([
      { permission: { key: Permission.REQUESTS_CREATE } },
    ]);
    repository.countHeadedDepartments.mockResolvedValue(0);

    const result = await service.getPermissionsForUser(
      'user-reg',
      Role.REQUESTER,
    );

    expect(result).not.toContain(Permission.REQUESTS_READ_DEPARTMENT);
    expect(result).not.toContain(Permission.REQUESTS_APPROVE_BUSINESS);
  });
});
