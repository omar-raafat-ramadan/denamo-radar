import { Role } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PermissionPolicy } from './permission.policy.js';
import { Permission } from './permissions.constants.js';

describe('PermissionPolicy (@Can route checks)', () => {
  let policy: PermissionPolicy;
  let permissionsService: { getPermissionsForRole: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    permissionsService = {
      getPermissionsForRole: vi
        .fn()
        .mockResolvedValue([Permission.REQUESTS_CREATE]),
    };
    policy = new PermissionPolicy(permissionsService as never);
  });

  const user = {
    id: 'u-1',
    email: 'requester@yourparts.com',
    role: Role.REQUESTER,
    departmentId: 'dept-1',
    sessionId: 's-1',
  };

  it('allows when the user role holds the permission', async () => {
    await expect(
      policy.has(user, Permission.REQUESTS_CREATE),
    ).resolves.toBe(true);
    expect(permissionsService.getPermissionsForRole).toHaveBeenCalledWith(
      Role.REQUESTER,
    );
  });

  it('denies when the user role does not hold the permission', async () => {
    await expect(policy.has(user, Permission.USERS_MANAGE)).resolves.toBe(
      false,
    );
  });

  it('denies a guest (no user)', async () => {
    await expect(
      policy.has(null, Permission.REQUESTS_CREATE),
    ).resolves.toBe(false);
    expect(permissionsService.getPermissionsForRole).not.toHaveBeenCalled();
  });
});
