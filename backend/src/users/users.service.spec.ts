import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_ROLE_PERMISSIONS,
  Permission,
} from '../auth/permissions/permissions.constants.js';
import { UsersService } from './users.service.js';

describe('UsersService (US-006 & US-007)', () => {
  let service: UsersService;
  let permissionsService: {
    getPermissionsForRole: ReturnType<typeof vi.fn>;
    getPermissionsMapForRoles: ReturnType<typeof vi.fn>;
  };
  let usersRepository: {
    findManyPaginated: ReturnType<typeof vi.fn>;
    findById: ReturnType<typeof vi.fn>;
    findBasicById: ReturnType<typeof vi.fn>;
    findDepartmentById: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
    updateRole: ReturnType<typeof vi.fn>;
    updateStatus: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    usersRepository = {
      findManyPaginated: vi.fn(),
      findById: vi.fn(),
      findBasicById: vi.fn(),
      findDepartmentById: vi.fn(),
      update: vi.fn(),
      updateRole: vi.fn(),
      updateStatus: vi.fn(),
    };

    permissionsService = {
      getPermissionsForRole: vi
        .fn()
        .mockImplementation(async (role: Role) => DEFAULT_ROLE_PERMISSIONS[role]),
      getPermissionsMapForRoles: vi
        .fn()
        .mockImplementation(async (roles: Role[]) => {
          const map = new Map<Role, Permission[]>();
          for (const role of roles) {
            map.set(role, DEFAULT_ROLE_PERMISSIONS[role]);
          }
          return map;
        }),
    };

    service = new UsersService(
      usersRepository as never,
      { t: vi.fn((key: string) => key) } as never,
      permissionsService as never,
    );
  });

  it('lists users with search and department filter and attaches role permissions', async () => {
    usersRepository.findManyPaginated.mockResolvedValue({
      items: [
        {
          id: 'u-1',
          name: 'Ahmed',
          email: 'ahmed@yourparts.com',
          role: Role.REQUESTER,
          isVerified: true,
          isActive: true,
        },
      ],
      meta: { total: 1, page: 1, limit: 20, totalPages: 1 },
    });

    const result = await service.findAll({
      search: 'ahmed',
      departmentId: 'dept-1',
    });

    expect(usersRepository.findManyPaginated).toHaveBeenCalledOnce();
    expect(result.items[0].permissions).toContain(Permission.REQUESTS_CREATE);
    expect(result.meta).toEqual({ total: 1, page: 1, limit: 20, totalPages: 1 });
  });

  it('throws NotFoundException when user does not exist', async () => {
    usersRepository.findById.mockResolvedValue(null);
    await expect(service.findOne('missing-id')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('validates department existence when updating user department', async () => {
    usersRepository.findBasicById.mockResolvedValue({ id: 'u-1' });
    usersRepository.findDepartmentById.mockResolvedValue(null);

    await expect(
      service.update('u-1', { departmentId: 'missing-dept' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('assigns a new role to a user', async () => {
    usersRepository.findBasicById.mockResolvedValue({ id: 'u-1' });
    usersRepository.updateRole.mockResolvedValue({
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

  it('updates user active status via repository', async () => {
    usersRepository.findBasicById.mockResolvedValue({
      id: 'u-1',
      isActive: true,
    });
    usersRepository.updateStatus.mockResolvedValue({
      id: 'u-1',
      role: Role.REQUESTER,
      isActive: false,
    });

    const result = await service.updateStatus('u-1', { isActive: false });

    expect(result.user.isActive).toBe(false);
    expect(usersRepository.updateStatus).toHaveBeenCalledWith('u-1', false);
  });
});
