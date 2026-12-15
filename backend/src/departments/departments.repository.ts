import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export const DEPARTMENT_SELECT = {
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
export class DepartmentsRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ------------------------------------------------------------
  // MARK: Find All
  // ------------------------------------------------------------
  findAll() {
    return this.prisma.department.findMany({
      orderBy: { name: 'asc' },
      select: DEPARTMENT_SELECT,
    });
  }

  // ------------------------------------------------------------
  // MARK: Find By Name / ID
  // ------------------------------------------------------------
  findByName(name: string) {
    return this.prisma.department.findUnique({ where: { name } });
  }

  findById(id: string) {
    return this.prisma.department.findUnique({ where: { id } });
  }

  findUserById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  // ------------------------------------------------------------
  // MARK: Create
  // ------------------------------------------------------------
  create(data: { name: string; hodId?: string }) {
    return this.prisma.department.create({
      data,
      select: DEPARTMENT_SELECT,
    });
  }

  // ------------------------------------------------------------
  // MARK: Update
  // ------------------------------------------------------------
  update(departmentId: string, data: { name?: string; hodId?: string | null }) {
    return this.prisma.department.update({
      where: { id: departmentId },
      data,
      select: DEPARTMENT_SELECT,
    });
  }

  // ------------------------------------------------------------
  // MARK: Update HOD
  // ------------------------------------------------------------
  updateHod(departmentId: string, hodId: string | null) {
    return this.prisma.department.update({
      where: { id: departmentId },
      data: { hodId },
      select: DEPARTMENT_SELECT,
    });
  }

  // ------------------------------------------------------------
  // MARK: Find By HOD
  // ------------------------------------------------------------
  findByHod(userId: string) {
    return this.prisma.department.findMany({
      where: { hodId: userId },
      orderBy: { name: 'asc' },
      select: DEPARTMENT_SELECT,
    });
  }
}
