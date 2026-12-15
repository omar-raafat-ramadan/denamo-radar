import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class GearModulesRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ------------------------------------------------------------
  // MARK: Find All
  // ------------------------------------------------------------
  findAll(includeInactive = false) {
    return this.prisma.gearModule.findMany({
      where: includeInactive ? undefined : { isActive: true },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    });
  }

  // ------------------------------------------------------------
  // MARK: Find By ID / Name
  // ------------------------------------------------------------
  findById(id: string) {
    return this.prisma.gearModule.findUnique({ where: { id } });
  }

  findByName(name: string) {
    return this.prisma.gearModule.findUnique({ where: { name } });
  }

  // ------------------------------------------------------------
  // MARK: Create
  // ------------------------------------------------------------
  create(data: { name: string; isOther?: boolean; sortOrder?: number }) {
    return this.prisma.gearModule.create({ data });
  }

  // ------------------------------------------------------------
  // MARK: Update
  // ------------------------------------------------------------
  update(
    id: string,
    data: {
      name?: string;
      isOther?: boolean;
      isActive?: boolean;
      sortOrder?: number;
    },
  ) {
    return this.prisma.gearModule.update({
      where: { id },
      data,
    });
  }
}
