import { ConflictException, NotFoundException } from '@nestjs/common';
import { ReasonType } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ReasonsService } from './reasons.service.js';

describe('ReasonsService (US-012)', () => {
  let service: ReasonsService;
  let reasonsRepository: {
    findAll: ReturnType<typeof vi.fn>;
    findById: ReturnType<typeof vi.fn>;
    findByTypeAndLabel: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    reasonsRepository = {
      findAll: vi.fn(),
      findById: vi.fn(),
      findByTypeAndLabel: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    };

    service = new ReasonsService(
      reasonsRepository as never,
      { t: vi.fn((key: string) => key) } as never,
    );
  });

  it('lists reasons filtered by decision type', async () => {
    reasonsRepository.findAll.mockResolvedValue([
      {
        id: 'reason-1',
        type: ReasonType.HOD_REJECTION,
        label: 'Not aligned with department priorities',
      },
    ]);

    const result = await service.findAll({ type: ReasonType.HOD_REJECTION });

    expect(reasonsRepository.findAll).toHaveBeenCalledWith({
      type: ReasonType.HOD_REJECTION,
    });
    expect(result).toHaveLength(1);
  });

  it('creates a new reason for a decision type', async () => {
    reasonsRepository.findByTypeAndLabel.mockResolvedValue(null);
    reasonsRepository.create.mockResolvedValue({
      id: 'reason-2',
      type: ReasonType.FEATURE_DECLINE,
      label: 'Out of product roadmap scope',
    });

    const result = await service.create({
      type: ReasonType.FEATURE_DECLINE,
      label: ' Out of product roadmap scope ',
    });

    expect(reasonsRepository.create).toHaveBeenCalledWith({
      type: ReasonType.FEATURE_DECLINE,
      label: 'Out of product roadmap scope',
    });
    expect(result.type).toBe(ReasonType.FEATURE_DECLINE);
  });

  it('rejects duplicate reason label within the same decision type', async () => {
    reasonsRepository.findByTypeAndLabel.mockResolvedValue({
      id: 'reason-1',
      type: ReasonType.DEFECT_DECLINE,
      label: 'Working as designed',
    });

    await expect(
      service.create({
        type: ReasonType.DEFECT_DECLINE,
        label: 'Working as designed',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('updates an existing reason', async () => {
    reasonsRepository.findById.mockResolvedValue({
      id: 'reason-1',
      type: ReasonType.DEFECT_DECLINE,
      label: 'Cannot reproduce',
      isActive: true,
    });
    reasonsRepository.findByTypeAndLabel.mockResolvedValue(null);
    reasonsRepository.update.mockResolvedValue({
      id: 'reason-1',
      type: ReasonType.DEFECT_DECLINE,
      label: 'Cannot reproduce on staging',
      isActive: true,
    });

    const result = await service.update('reason-1', {
      label: 'Cannot reproduce on staging',
    });

    expect(result.reason.label).toBe('Cannot reproduce on staging');
  });

  it('throws NotFoundException when updating a missing reason', async () => {
    reasonsRepository.findById.mockResolvedValue(null);

    await expect(
      service.update('missing-id', { isActive: false }),
    ).rejects.toThrow(NotFoundException);
  });
});
