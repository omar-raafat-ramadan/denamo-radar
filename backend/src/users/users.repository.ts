import { Injectable } from '@nestjs/common';
import { Prisma, Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';

export const USER_DETAIL_SELECT = {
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
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ------------------------------------------------------------
  // MARK: Find Many
  // ------------------------------------------------------------
  findMany(where: Prisma.UserWhereInput) {
    return this.prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: USER_DETAIL_SELECT,
    });
  }

  // ------------------------------------------------------------
  // MARK: Find By ID
  // ------------------------------------------------------------
  findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      select: USER_DETAIL_SELECT,
    });
  }

  findBasicById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  // ------------------------------------------------------------
  // MARK: Find Department By ID
  // ------------------------------------------------------------
  findDepartmentById(id: string) {
    return this.prisma.department.findUnique({ where: { id } });
  }

  // ------------------------------------------------------------
  // MARK: Update User
  // ------------------------------------------------------------
  update(
    id: string,
    data: { name?: string; role?: Role; departmentId?: string },
  ) {
    return this.prisma.user.update({
      where: { id },
      data,
      select: USER_DETAIL_SELECT,
    });
  }

  // ------------------------------------------------------------
  // MARK: Update Role
  // ------------------------------------------------------------
  updateRole(id: string, role: Role) {
    return this.prisma.user.update({
      where: { id },
      data: { role },
      select: USER_DETAIL_SELECT,
    });
  }

  // ------------------------------------------------------------
  // MARK: Update Status
  // ------------------------------------------------------------
  async updateStatus(id: string, isActive: boolean) {
    const [updated] = await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id },
        data: { isActive },
        select: USER_DETAIL_SELECT,
      }),
      ...(!isActive
        ? [
            this.prisma.session.updateMany({
              where: { userId: id, revokedAt: null },
              data: { revokedAt: new Date() },
            }),
          ]
        : []),
    ]);

    return updated;
  }
}
