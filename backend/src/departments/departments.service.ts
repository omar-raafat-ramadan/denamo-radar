import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { DepartmentsRepository } from './departments.repository.js';
import { AssignHodDto } from './dto/assign-hod.dto.js';
import { CreateDepartmentDto } from './dto/create-department.dto.js';

@Injectable()
export class DepartmentsService {
  constructor(
    private readonly departmentsRepository: DepartmentsRepository,
    private readonly i18n: I18nService,
  ) {}

  // ------------------------------------------------------------
  // MARK: Find All Departments
  // ------------------------------------------------------------
  async findAll() {
    return this.departmentsRepository.findAll();
  }

  // ------------------------------------------------------------
  // MARK: Create Department
  // ------------------------------------------------------------
  async create(dto: CreateDepartmentDto) {
    const name = dto.name.trim();
    const existing = await this.departmentsRepository.findByName(name);
    if (existing)
      throw new ConflictException(this.i18n.t('errors.departmentAlreadyExists'));

    if (dto.hodId) {
      const hodUser = await this.departmentsRepository.findUserById(dto.hodId);
      if (!hodUser)
        throw new BadRequestException(this.i18n.t('errors.hodUserNotFound'));
    }

    return this.departmentsRepository.create({
      name,
      ...(dto.hodId ? { hodId: dto.hodId } : {}),
    });
  }

  // ------------------------------------------------------------
  // MARK: Assign HOD
  // ------------------------------------------------------------
  async assignHod(departmentId: string, dto: AssignHodDto) {
    const department = await this.departmentsRepository.findById(departmentId);
    if (!department)
      throw new NotFoundException(this.i18n.t('errors.departmentNotFound'));

    if (dto.hodId) {
      const hodUser = await this.departmentsRepository.findUserById(dto.hodId);
      if (!hodUser)
        throw new BadRequestException(this.i18n.t('errors.hodUserNotFound'));
    }

    const updated = await this.departmentsRepository.updateHod(
      departmentId,
      dto.hodId ?? null,
    );

    return {
      message: this.i18n.t('messages.departmentHodUpdated'),
      department: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Find Departments By HOD
  // ------------------------------------------------------------
  async findByHod(userId: string) {
    const user = await this.departmentsRepository.findUserById(userId);
    if (!user) throw new NotFoundException(this.i18n.t('errors.userNotFound'));

    return this.departmentsRepository.findByHod(userId);
  }
}
