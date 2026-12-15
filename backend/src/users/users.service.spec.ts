import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { UsersService } from './users.service.js';

describe('UsersService (US-006 & US-007)', () => {
  let service: UsersService;
  let prisma: {
    user: {
      findMany: ReturnType<typeof vi.fn>;
      findUnique: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
    };
    department: {
      findUnique: ReturnType<typeof vi.fn>;
    };
    session: {
      updateMany: ReturnType<typeof vi.fn>;
    };
    $transaction: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    prisma = {
      user: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
      },
      department: {
        findUnique: vi.fn(),
      },
      session: {
        updateMany: vi.fn(),
      },
      $transaction: vi.fn(async (ops: Promise<unknown>[]) => Promise.all(ops)),
    };

    service = new UsersService(
      prisma as never,
      { t: vi.fn((key: string) => key) } as never,
    );
  });

  it('lists users with search and department filter and attaches role permissions', async () => {
    prisma.user.findMany.mockResolvedValue([
      {
        id: 'u-1',
        name: 'Ahmed',
        email: 'ahmed@yourparts.com',
        role: Role.REQUESTER,
        isVerified: true,
        isActive: true,
      },
    ]);

    const result = await service.findAll({
      search: 'ahmed',
      departmentId: 'dept-1',
    });

    expect(prisma.user.findMany).toHaveBeenCalledOnce();
    expect(result[0].permissions).toContain(Permission.REQUESTS_CREATE);
  });

  it('returns all 9 defined roles with permissions', () => {
    const roles = service.getRoles();
    expect(roles).toHaveLength(9);
    expect(roles.find((r) => r.role === Role.ADMIN)?.permissions).toContain(
      Permission.ROLES_MANAGE,
    );
  });

  it('throws NotFoundException when user does not exist', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    await expect(service.findOne('missing-id')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('validates department existence when updating user department', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: 'u-1' });
    prisma.department.findUnique.mockResolvedValue(null);

    await expect(
      service.update('u-1', { departmentId: 'missing-dept' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('assigns a new role to a user', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: 'u-1' });
    prisma.user.update.mockResolvedValue({
      id: 'u-1',
      email: 'hod@yourparts.com',
      role: Role.DEPARTMENT_HOD,
    });

    const result = await service.updateRole('u-1', {
      role: Role.DEPARTMENT_HOD,
    });

    expect(result.user.role).toBe(Role.DEPARTMENT_HOD);
    expect(result.user.permissions).toContain(
      Permission.REQUESTS_APPROVE_BUSINESS,
    );
  });

  it('revokes active sessions when deactivating a user', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: 'u-1', isActive: true });
    prisma.user.update.mockResolvedValue({
      id: 'u-1',
      role: Role.REQUESTER,
      isActive: false,
    });
    prisma.session.updateMany.mockResolvedValue({ count: 2 });

    const result = await service.updateStatus('u-1', { isActive: false });

    expect(result.user.isActive).toBe(false);
    expect(prisma.session.updateMany).toHaveBeenCalledOnce();
  });
});
