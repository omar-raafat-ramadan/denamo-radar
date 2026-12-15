import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { I18nContext, I18nService } from 'nestjs-i18n';
import {
  getPermissionsForRole,
  ROLE_DEFINITIONS,
} from '../auth/permissions/permissions.constants.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { QueryUsersDto } from './dto/query-users.dto.js';
import { UpdateUserRoleDto } from './dto/update-user-role.dto.js';
import { UpdateUserStatusDto } from './dto/update-user-status.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

const USER_DETAIL_SELECT = {
  id: true,
  name: true,
  email: true,
  role: true,
  isVerified: true,
  isActive: true,
  emailVerifiedAt: true,
  createdAt: true,
  updatedAt: true,
  department: {
    select: {
      id: true,
      name: true,
      hod: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  },
  headedDepartments: {
    select: {
      id: true,
      name: true,
    },
  },
} as const;

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  private t(key: string): string {
    return this.i18n.t(key, { lang: I18nContext.current()?.lang });
  }

  // ------------------------------------------------------------
  // MARK: Find All Users
  // ------------------------------------------------------------
  async findAll(query: QueryUsersDto) {
    const where: Prisma.UserWhereInput = {};

    if (query.search?.trim()) {
      const term = query.search.trim();
      where.OR = [
        { name: { contains: term, mode: 'insensitive' } },
        { email: { contains: term, mode: 'insensitive' } },
      ];
    }

    if (query.departmentId) {
      where.departmentId = query.departmentId;
    }

    if (query.role) {
      where.role = query.role;
    }

    if (query.isActive !== undefined) {
      where.isActive = query.isActive;
    }

    const users = await this.prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: USER_DETAIL_SELECT,
    });

    return users.map((user) => ({
      ...user,
      permissions: getPermissionsForRole(user.role),
    }));
  }

  // ------------------------------------------------------------
  // MARK: Get Roles
  // ------------------------------------------------------------
  getRoles() {
    return Object.values(ROLE_DEFINITIONS);
  }

  // ------------------------------------------------------------
  // MARK: Find One User
  // ------------------------------------------------------------
  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: USER_DETAIL_SELECT,
    });

    if (!user) {
      throw new NotFoundException(this.t('errors.userNotFound'));
    }

    return {
      ...user,
      permissions: getPermissionsForRole(user.role),
    };
  }

  // ------------------------------------------------------------
  // MARK: Update User
  // ------------------------------------------------------------
  async update(id: string, dto: UpdateUserDto) {
    const existing = await this.prisma.user.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(this.t('errors.userNotFound'));
    }

    if (dto.departmentId) {
      const department = await this.prisma.department.findUnique({
        where: { id: dto.departmentId },
      });
      if (!department) {
        throw new BadRequestException(this.t('errors.departmentNotFound'));
      }
    }

    const updated = await this.prisma.user.update({
      where: { id },
      data: {
        ...(dto.name !== undefined ? { name: dto.name } : {}),
        ...(dto.role !== undefined ? { role: dto.role } : {}),
        ...(dto.departmentId !== undefined
          ? { departmentId: dto.departmentId }
          : {}),
      },
      select: USER_DETAIL_SELECT,
    });

    return {
      ...updated,
      permissions: getPermissionsForRole(updated.role),
    };
  }

  // ------------------------------------------------------------
  // MARK: Update User Role
  // ------------------------------------------------------------
  async updateRole(id: string, dto: UpdateUserRoleDto) {
    const existing = await this.prisma.user.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(this.t('errors.userNotFound'));
    }

    const updated = await this.prisma.user.update({
      where: { id },
      data: { role: dto.role },
      select: USER_DETAIL_SELECT,
    });

    return {
      message: this.t('messages.userRoleUpdated'),
      user: {
        ...updated,
        permissions: getPermissionsForRole(updated.role),
      },
    };
  }

  // ------------------------------------------------------------
  // MARK: Update User Status
  // ------------------------------------------------------------
  async updateStatus(id: string, dto: UpdateUserStatusDto) {
    const existing = await this.prisma.user.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(this.t('errors.userNotFound'));
    }

    const [updated] = await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id },
        data: { isActive: dto.isActive },
        select: USER_DETAIL_SELECT,
      }),
      ...(!dto.isActive
        ? [
            this.prisma.session.updateMany({
              where: { userId: id, revokedAt: null },
              data: { revokedAt: new Date() },
            }),
          ]
        : []),
    ]);

    return {
      message: this.t('messages.userStatusUpdated'),
      user: {
        ...updated,
        permissions: getPermissionsForRole(updated.role),
      },
    };
  }
}
