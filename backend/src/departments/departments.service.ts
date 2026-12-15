import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { I18nContext, I18nService } from 'nestjs-i18n';
import { PrismaService } from '../prisma/prisma.service.js';
import { AssignHodDto } from './dto/assign-hod.dto.js';
import { CreateDepartmentDto } from './dto/create-department.dto.js';

const DEPARTMENT_SELECT = {
  id: true,
  name: true,
  hodId: true,
  hod: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
  _count: {
    select: {
      users: true,
    },
  },
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class DepartmentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  private t(key: string): string {
    return this.i18n.t(key, { lang: I18nContext.current()?.lang });
  }

  // ------------------------------------------------------------
  // MARK: Find All Departments
  // ------------------------------------------------------------
  async findAll() {
    return this.prisma.department.findMany({
      orderBy: { name: 'asc' },
      select: DEPARTMENT_SELECT,
    });
  }

  // ------------------------------------------------------------
  // MARK: Create Department
  // ------------------------------------------------------------
  async create(dto: CreateDepartmentDto) {
    const name = dto.name.trim();
    const existing = await this.prisma.department.findUnique({
      where: { name },
    });
    if (existing) {
      throw new ConflictException(this.t('errors.departmentAlreadyExists'));
    }

    if (dto.hodId) {
      const hodUser = await this.prisma.user.findUnique({
        where: { id: dto.hodId },
      });
      if (!hodUser) {
        throw new BadRequestException(this.t('errors.hodUserNotFound'));
      }
    }

    return this.prisma.department.create({
      data: {
        name,
        ...(dto.hodId ? { hodId: dto.hodId } : {}),
      },
      select: DEPARTMENT_SELECT,
    });
  }

  // ------------------------------------------------------------
  // MARK: Assign HOD
  // ------------------------------------------------------------
  async assignHod(departmentId: string, dto: AssignHodDto) {
    const department = await this.prisma.department.findUnique({
      where: { id: departmentId },
    });
    if (!department) {
      throw new NotFoundException(this.t('errors.departmentNotFound'));
    }

    if (dto.hodId) {
      const hodUser = await this.prisma.user.findUnique({
        where: { id: dto.hodId },
      });
      if (!hodUser) {
        throw new BadRequestException(this.t('errors.hodUserNotFound'));
      }
    }

    const updated = await this.prisma.department.update({
      where: { id: departmentId },
      data: { hodId: dto.hodId ?? null },
      select: DEPARTMENT_SELECT,
    });

    return {
      message: this.t('messages.departmentHodUpdated'),
      department: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Find Departments By HOD
  // ------------------------------------------------------------
  async findByHod(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new NotFoundException(this.t('errors.userNotFound'));
    }

    return this.prisma.department.findMany({
      where: { hodId: userId },
      orderBy: { name: 'asc' },
      select: DEPARTMENT_SELECT,
    });
  }
}
