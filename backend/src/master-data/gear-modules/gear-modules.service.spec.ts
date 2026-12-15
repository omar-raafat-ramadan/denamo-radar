import { ConflictException, NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GearModulesService } from './gear-modules.service.js';

describe('GearModulesService (US-011)', () => {
  let service: GearModulesService;
  let gearModulesRepository: {
    findAll: ReturnType<typeof vi.fn>;
    findById: ReturnType<typeof vi.fn>;
    findByName: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    gearModulesRepository = {
      findAll: vi.fn(),
      findById: vi.fn(),
      findByName: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    };

    service = new GearModulesService(
      gearModulesRepository as never,
      { t: vi.fn((key: string) => key) } as never,
    );
  });

  it('lists active Gear modules by default', async () => {
    gearModulesRepository.findAll.mockResolvedValue([
      { id: 'mod-1', name: 'Sales & Customers', isOther: false },
      { id: 'mod-8', name: 'Other', isOther: true },
    ]);

    const result = await service.findAll();

    expect(gearModulesRepository.findAll).toHaveBeenCalledWith(false);
    expect(result).toHaveLength(2);
  });

  it('creates a new Gear module when name is unique', async () => {
    gearModulesRepository.findByName.mockResolvedValue(null);
    gearModulesRepository.create.mockResolvedValue({
      id: 'mod-9',
      name: 'Analytics',
      isOther: false,
      sortOrder: 9,
    });

    const result = await service.create({
      name: ' Analytics ',
      isOther: false,
      sortOrder: 9,
    });

    expect(gearModulesRepository.create).toHaveBeenCalledWith({
      name: 'Analytics',
      isOther: false,
      sortOrder: 9,
    });
    expect(result.name).toBe('Analytics');
  });

  it('rejects duplicate Gear module names', async () => {
    gearModulesRepository.findByName.mockResolvedValue({
      id: 'mod-1',
      name: 'Worker App',
    });

    await expect(service.create({ name: 'Worker App' })).rejects.toThrow(
      ConflictException,
    );
  });

  it('updates an existing Gear module', async () => {
    gearModulesRepository.findById.mockResolvedValue({
      id: 'mod-1',
      name: 'Worker App',
      isActive: true,
    });
    gearModulesRepository.update.mockResolvedValue({
      id: 'mod-1',
      name: 'Worker App',
      isActive: false,
    });

    const result = await service.update('mod-1', { isActive: false });

    expect(gearModulesRepository.update).toHaveBeenCalledWith('mod-1', {
      isActive: false,
    });
    expect(result.gearModule.isActive).toBe(false);
  });

  it('throws NotFoundException when updating a missing Gear module', async () => {
    gearModulesRepository.findById.mockResolvedValue(null);

    await expect(
      service.update('missing-id', { name: 'New Name' }),
    ).rejects.toThrow(NotFoundException);
  });
});
