import { BadRequestException, NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DepartmentsService } from './departments.service.js';

describe('DepartmentsService (US-009)', () => {
  let service: DepartmentsService;
  let prisma: {
    department: {
      findMany: ReturnType<typeof vi.fn>;
      findUnique: ReturnType<typeof vi.fn>;
      create: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
    };
    user: {
      findUnique: ReturnType<typeof vi.fn>;
    };
  };

  beforeEach(() => {
    prisma = {
      department: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
      },
      user: {
        findUnique: vi.fn(),
      },
    };

    service = new DepartmentsService(
      prisma as never,
      { t: vi.fn((key: string) => key) } as never,
    );
  });

  it('assigns an existing user as HOD for a department', async () => {
    prisma.department.findUnique.mockResolvedValue({ id: 'dept-1' });
    prisma.user.findUnique.mockResolvedValue({ id: 'hod-1' });
    prisma.department.update.mockResolvedValue({
      id: 'dept-1',
      name: 'Operations',
      hodId: 'hod-1',
    });

    const result = await service.assignHod('dept-1', { hodId: 'hod-1' });

    expect(result.department.hodId).toBe('hod-1');
  });

  it('rejects assigning a non-existent user as HOD', async () => {
    prisma.department.findUnique.mockResolvedValue({ id: 'dept-1' });
    prisma.user.findUnique.mockResolvedValue(null);

    await expect(
      service.assignHod('dept-1', { hodId: 'missing-user' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('throws NotFoundException when department does not exist', async () => {
    prisma.department.findUnique.mockResolvedValue(null);

    await expect(
      service.assignHod('missing-dept', { hodId: 'hod-1' }),
    ).rejects.toThrow(NotFoundException);
  });

  it('lists all departments managed by a specific HOD', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: 'hod-1' });
    prisma.department.findMany.mockResolvedValue([
      { id: 'dept-1', name: 'Operations', hodId: 'hod-1' },
      { id: 'dept-2', name: 'Supply Chain', hodId: 'hod-1' },
    ]);

    const result = await service.findByHod('hod-1');

    expect(result).toHaveLength(2);
  });
});
