import { Injectable } from '@nestjs/common';
import { ReasonType } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class ReasonsRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ------------------------------------------------------------
  // MARK: Find All
  // ------------------------------------------------------------
  findAll(params: { type?: ReasonType; includeInactive?: boolean } = {}) {
    const { type, includeInactive = false } = params;
    return this.prisma.reason.findMany({
      where: {
        ...(type ? { type } : {}),
        ...(includeInactive ? {} : { isActive: true }),
      },
      orderBy: [{ type: 'asc' }, { label: 'asc' }],
    });
  }

  // ------------------------------------------------------------
  // MARK: Find By ID / Type & Label
  // ------------------------------------------------------------
  findById(id: string) {
    return this.prisma.reason.findUnique({ where: { id } });
  }

  findByTypeAndLabel(type: ReasonType, label: string) {
    return this.prisma.reason.findUnique({
      where: { type_label: { type, label } },
    });
  }

  // ------------------------------------------------------------
  // MARK: Create
  // ------------------------------------------------------------
  create(data: { label: string; type: ReasonType }) {
    return this.prisma.reason.create({ data });
  }

  // ------------------------------------------------------------
  // MARK: Update
  // ------------------------------------------------------------
  update(
    id: string,
    data: { label?: string; type?: ReasonType; isActive?: boolean },
  ) {
    return this.prisma.reason.update({
      where: { id },
      data,
    });
  }
}
