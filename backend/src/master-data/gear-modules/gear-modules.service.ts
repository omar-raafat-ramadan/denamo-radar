import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { CreateGearModuleDto } from './dto/create-gear-module.dto.js';
import { UpdateGearModuleDto } from './dto/update-gear-module.dto.js';
import { GearModulesRepository } from './gear-modules.repository.js';

@Injectable()
export class GearModulesService {
  constructor(
    private readonly gearModulesRepository: GearModulesRepository,
    private readonly i18n: I18nService,
  ) {}

  // ------------------------------------------------------------
  // MARK: Find All Gear Modules
  // ------------------------------------------------------------
  async findAll(includeInactive = false) {
    return this.gearModulesRepository.findAll(includeInactive);
  }

  // ------------------------------------------------------------
  // MARK: Create Gear Module
  // ------------------------------------------------------------
  async create(dto: CreateGearModuleDto) {
    const name = dto.name.trim();
    const existing = await this.gearModulesRepository.findByName(name);
    if (existing) {
      throw new ConflictException(
        this.i18n.t('errors.gearModuleAlreadyExists'),
      );
    }

    return this.gearModulesRepository.create({
      name,
      ...(dto.isOther !== undefined ? { isOther: dto.isOther } : {}),
      ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
    });
  }

  // ------------------------------------------------------------
  // MARK: Update Gear Module
  // ------------------------------------------------------------
  async update(id: string, dto: UpdateGearModuleDto) {
    const gearModule = await this.gearModulesRepository.findById(id);
    if (!gearModule) {
      throw new NotFoundException(this.i18n.t('errors.gearModuleNotFound'));
    }

    const updateData: {
      name?: string;
      isOther?: boolean;
      isActive?: boolean;
      sortOrder?: number;
    } = {};

    if (dto.name !== undefined) {
      const trimmedName = dto.name.trim();
      if (trimmedName !== gearModule.name) {
        const existing =
          await this.gearModulesRepository.findByName(trimmedName);
        if (existing) {
          throw new ConflictException(
            this.i18n.t('errors.gearModuleAlreadyExists'),
          );
        }
      }
      updateData.name = trimmedName;
    }

    if (dto.isOther !== undefined) updateData.isOther = dto.isOther;
    if (dto.isActive !== undefined) updateData.isActive = dto.isActive;
    if (dto.sortOrder !== undefined) updateData.sortOrder = dto.sortOrder;

    const updated = await this.gearModulesRepository.update(id, updateData);

    return {
      message: this.i18n.t('messages.gearModuleUpdated'),
      gearModule: updated,
    };
  }
}
