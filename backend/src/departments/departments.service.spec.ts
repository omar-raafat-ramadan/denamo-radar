import { BadRequestException, NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DepartmentsService } from './departments.service.js';

describe('DepartmentsService (US-009)', () => {
  let service: DepartmentsService;
  let departmentsRepository: {
    findAll: ReturnType<typeof vi.fn>;
    findByName: ReturnType<typeof vi.fn>;
    findById: ReturnType<typeof vi.fn>;
    findUserById: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    updateHod: ReturnType<typeof vi.fn>;
    findByHod: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    departmentsRepository = {
      findAll: vi.fn(),
      findByName: vi.fn(),
      findById: vi.fn(),
      findUserById: vi.fn(),
      create: vi.fn(),
      updateHod: vi.fn(),
      findByHod: vi.fn(),
    };

    service = new DepartmentsService(
      departmentsRepository as never,
      { t: vi.fn((key: string) => key) } as never,
    );
  });

  it('assigns an existing user as HOD for a department', async () => {
    departmentsRepository.findById.mockResolvedValue({ id: 'dept-1' });
    departmentsRepository.findUserById.mockResolvedValue({ id: 'hod-1' });
    departmentsRepository.updateHod.mockResolvedValue({
      id: 'dept-1',
      name: 'Operations',
      hodId: 'hod-1',
    });

    const result = await service.assignHod('dept-1', { hodId: 'hod-1' });

    expect(result.department.hodId).toBe('hod-1');
  });

  it('rejects assigning a non-existent user as HOD', async () => {
    departmentsRepository.findById.mockResolvedValue({ id: 'dept-1' });
    departmentsRepository.findUserById.mockResolvedValue(null);

    await expect(
      service.assignHod('dept-1', { hodId: 'missing-user' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('throws NotFoundException when department does not exist', async () => {
    departmentsRepository.findById.mockResolvedValue(null);

    await expect(
      service.assignHod('missing-dept', { hodId: 'hod-1' }),
    ).rejects.toThrow(NotFoundException);
  });

  it('lists all departments managed by a specific HOD', async () => {
    departmentsRepository.findUserById.mockResolvedValue({ id: 'hod-1' });
    departmentsRepository.findByHod.mockResolvedValue([
      { id: 'dept-1', name: 'Operations', hodId: 'hod-1' },
      { id: 'dept-2', name: 'Supply Chain', hodId: 'hod-1' },
    ]);

    const result = await service.findByHod('hod-1');

    expect(result).toHaveLength(2);
  });
});
