import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DepartmentsService } from './departments.service.js';

describe('DepartmentsService (US-009 & US-010)', () => {
  let service: DepartmentsService;
  let departmentsRepository: {
    findAll: ReturnType<typeof vi.fn>;
    findByName: ReturnType<typeof vi.fn>;
    findById: ReturnType<typeof vi.fn>;
    findUserById: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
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
      update: vi.fn(),
      updateHod: vi.fn(),
      findByHod: vi.fn(),
    };

    service = new DepartmentsService(
      departmentsRepository as never,
      { t: vi.fn((key: string) => key) } as never,
    );
  });

  it('creates a new department when name is unique', async () => {
    departmentsRepository.findByName.mockResolvedValue(null);
    departmentsRepository.create.mockResolvedValue({
      id: 'dept-1',
      name: 'Finance',
      hodId: null,
    });

    const result = await service.create({ name: ' Finance ' });

    expect(departmentsRepository.create).toHaveBeenCalledWith({
      name: 'Finance',
    });
    expect(result.name).toBe('Finance');
  });

  it('rejects creating a duplicate department', async () => {
    departmentsRepository.findByName.mockResolvedValue({
      id: 'dept-1',
      name: 'Finance',
    });

    await expect(service.create({ name: 'Finance' })).rejects.toThrow(
      ConflictException,
    );
  });

  it('updates a department name and HOD', async () => {
    departmentsRepository.findById.mockResolvedValue({
      id: 'dept-1',
      name: 'Operations - Fulfilment',
      hodId: null,
    });
    departmentsRepository.findByName.mockResolvedValue(null);
    departmentsRepository.findUserById.mockResolvedValue({ id: 'hod-1' });
    departmentsRepository.update.mockResolvedValue({
      id: 'dept-1',
      name: 'Operations - Logistics',
      hodId: 'hod-1',
    });

    const result = await service.update('dept-1', {
      name: 'Operations - Logistics',
      hodId: 'hod-1',
    });

    expect(departmentsRepository.update).toHaveBeenCalledWith('dept-1', {
      name: 'Operations - Logistics',
      hodId: 'hod-1',
    });
    expect(result.department.name).toBe('Operations - Logistics');
  });

  it('rejects updating a department to an already existing name', async () => {
    departmentsRepository.findById.mockResolvedValue({
      id: 'dept-1',
      name: 'Finance',
    });
    departmentsRepository.findByName.mockResolvedValue({
      id: 'dept-2',
      name: 'Commercial - Sales',
    });

    await expect(
      service.update('dept-1', { name: 'Commercial - Sales' }),
    ).rejects.toThrow(ConflictException);
  });

  it('assigns an existing user as HOD for a department', async () => {
    departmentsRepository.findById.mockResolvedValue({ id: 'dept-1' });
    departmentsRepository.findUserById.mockResolvedValue({ id: 'hod-1' });
    departmentsRepository.updateHod.mockResolvedValue({
      id: 'dept-1',
      name: 'Operations - Fulfilment',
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
      { id: 'dept-1', name: 'Operations - Fulfilment', hodId: 'hod-1' },
      { id: 'dept-2', name: 'Operations - Logistics', hodId: 'hod-1' },
    ]);

    const result = await service.findByHod('hod-1');

    expect(result).toHaveLength(2);
  });
});
