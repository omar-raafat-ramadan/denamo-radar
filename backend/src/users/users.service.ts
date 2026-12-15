import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, Role } from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import { PermissionsService } from '../auth/permissions/permissions.service.js';
import { QueryUsersDto } from './dto/query-users.dto.js';
import { UpdateRolePermissionsDto } from './dto/update-role-permissions.dto.js';
import { UpdateUserRoleDto } from './dto/update-user-role.dto.js';
import { UpdateUserStatusDto } from './dto/update-user-status.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersRepository } from './users.repository.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly i18n: I18nService,
    private readonly permissionsService: PermissionsService,
  ) {}

  // ------------------------------------------------------------
  // MARK: Attach Permissions
  // ------------------------------------------------------------
  private async withPermissions<T extends { role: Role }>(user: T) {
    return {
      ...user,
      permissions: await this.permissionsService.getPermissionsForRole(
        user.role,
      ),
    };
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

    if (query.departmentId) where.departmentId = query.departmentId;

    if (query.role) where.role = query.role;

    if (query.isActive !== undefined) where.isActive = query.isActive;

    const users = await this.usersRepository.findMany(where);

    return Promise.all(users.map((user) => this.withPermissions(user)));
  }

  // ------------------------------------------------------------
  // MARK: Get Roles
  // ------------------------------------------------------------
  getRoles() {
    return this.permissionsService.getRoles();
  }

  // ------------------------------------------------------------
  // MARK: List Permission Catalog
  // ------------------------------------------------------------
  listPermissions() {
    return this.permissionsService.listPermissions();
  }

  // ------------------------------------------------------------
  // MARK: Update Role Permissions
  // ------------------------------------------------------------
  updateRolePermissions(role: Role, dto: UpdateRolePermissionsDto) {
    return this.permissionsService.setRolePermissions(role, dto.permissions);
  }

  // ------------------------------------------------------------
  // MARK: Find One User
  // ------------------------------------------------------------
  async findOne(id: string) {
    const user = await this.usersRepository.findById(id);

    if (!user) throw new NotFoundException(this.i18n.t('errors.userNotFound'));

    return this.withPermissions(user);
  }

  // ------------------------------------------------------------
  // MARK: Update User
  // ------------------------------------------------------------
  async update(id: string, dto: UpdateUserDto) {
    const existing = await this.usersRepository.findBasicById(id);
    if (!existing) throw new NotFoundException(this.i18n.t('errors.userNotFound'));

    if (dto.departmentId) {
      const department = await this.usersRepository.findDepartmentById(
        dto.departmentId,
      );
      if (!department)
        throw new BadRequestException(this.i18n.t('errors.departmentNotFound'));
    }

    const updated = await this.usersRepository.update(id, {
      ...(dto.name !== undefined ? { name: dto.name } : {}),
      ...(dto.role !== undefined ? { role: dto.role } : {}),
      ...(dto.departmentId !== undefined
        ? { departmentId: dto.departmentId }
        : {}),
    });

    return this.withPermissions(updated);
  }

  // ------------------------------------------------------------
  // MARK: Update User Role
  // ------------------------------------------------------------
  async updateRole(id: string, dto: UpdateUserRoleDto) {
    const existing = await this.usersRepository.findBasicById(id);
    if (!existing) throw new NotFoundException(this.i18n.t('errors.userNotFound'));

    const updated = await this.usersRepository.updateRole(id, dto.role);

    return {
      message: this.i18n.t('messages.userRoleUpdated'),
      user: await this.withPermissions(updated),
    };
  }

  // ------------------------------------------------------------
  // MARK: Update User Status
  // ------------------------------------------------------------
  async updateStatus(id: string, dto: UpdateUserStatusDto) {
    const existing = await this.usersRepository.findBasicById(id);
    if (!existing) throw new NotFoundException(this.i18n.t('errors.userNotFound'));

    const updated = await this.usersRepository.updateStatus(id, dto.isActive);

    return {
      message: this.i18n.t('messages.userStatusUpdated'),
      user: await this.withPermissions(updated),
    };
  }
}
