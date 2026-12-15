import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ReasonType } from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import { CreateReasonDto } from './dto/create-reason.dto.js';
import { UpdateReasonDto } from './dto/update-reason.dto.js';
import { ReasonsRepository } from './reasons.repository.js';

@Injectable()
export class ReasonsService {
  constructor(
    private readonly reasonsRepository: ReasonsRepository,
    private readonly i18n: I18nService,
  ) {}

  // ------------------------------------------------------------
  // MARK: Find All Reasons
  // ------------------------------------------------------------
  async findAll(params: { type?: ReasonType; includeInactive?: boolean } = {}) {
    return this.reasonsRepository.findAll(params);
  }

  // ------------------------------------------------------------
  // MARK: Create Reason
  // ------------------------------------------------------------
  async create(dto: CreateReasonDto) {
    const label = dto.label.trim();
    const existing = await this.reasonsRepository.findByTypeAndLabel(
      dto.type,
      label,
    );
    if (existing) {
      throw new ConflictException(this.i18n.t('errors.reasonAlreadyExists'));
    }

    return this.reasonsRepository.create({
      label,
      type: dto.type,
    });
  }

  // ------------------------------------------------------------
  // MARK: Update Reason
  // ------------------------------------------------------------
  async update(id: string, dto: UpdateReasonDto) {
    const reason = await this.reasonsRepository.findById(id);
    if (!reason) {
      throw new NotFoundException(this.i18n.t('errors.reasonNotFound'));
    }

    const nextType = dto.type ?? reason.type;
    const nextLabel = dto.label !== undefined ? dto.label.trim() : reason.label;

    if (nextType !== reason.type || nextLabel !== reason.label) {
      const existing = await this.reasonsRepository.findByTypeAndLabel(
        nextType,
        nextLabel,
      );
      if (existing) {
        throw new ConflictException(this.i18n.t('errors.reasonAlreadyExists'));
      }
    }

    const updateData: { label?: string; type?: ReasonType; isActive?: boolean } =
      {};
    if (dto.label !== undefined) updateData.label = nextLabel;
    if (dto.type !== undefined) updateData.type = dto.type;
    if (dto.isActive !== undefined) updateData.isActive = dto.isActive;

    const updated = await this.reasonsRepository.update(id, updateData);

    return {
      message: this.i18n.t('messages.reasonUpdated'),
      reason: updated,
    };
  }
}
