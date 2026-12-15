import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export type CreateNotificationInput = {
  userId: string;
  requestId?: string | null;
  title: string;
  message: string;
  type?: string;
};

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateNotificationInput) {
    return this.prisma.notification.create({
      data: {
        userId: input.userId,
        requestId: input.requestId ?? null,
        title: input.title,
        message: input.message,
        type: input.type ?? 'INFO',
      },
    });
  }

  async createMany(inputs: CreateNotificationInput[]) {
    const valid = inputs.filter((i) => Boolean(i.userId));
    if (valid.length === 0) return;

    await this.prisma.notification.createMany({
      data: valid.map((input) => ({
        userId: input.userId,
        requestId: input.requestId ?? null,
        title: input.title,
        message: input.message,
        type: input.type ?? 'INFO',
      })),
    });
  }

  /** In-app notifications are secondary to the change that triggered them, so failures are logged rather than thrown. */
  async createManySafely(inputs: CreateNotificationInput[]): Promise<void> {
    try {
      await this.createMany(inputs);
    } catch (error) {
      this.logger.error(
        'Failed to create in-app notifications',
        error instanceof Error ? error.stack : String(error),
      );
    }
  }

  async listForUser(userId: string, page = 1, limit = 30) {
    const safePage = Math.max(page, 1);
    const safeLimit = Math.min(Math.max(limit, 1), 100);
    const skip = (safePage - 1) * safeLimit;

    const [items, total, unreadCount] = await this.prisma.$transaction([
      this.prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: safeLimit,
      }),
      this.prisma.notification.count({
        where: { userId },
      }),
      this.prisma.notification.count({
        where: { userId, isRead: false },
      }),
    ]);

    return {
      items,
      unreadCount,
      meta: {
        total,
        page: safePage,
        limit: safeLimit,
        totalPages: Math.ceil(total / safeLimit),
      },
    };
  }

  async getUnreadCount(userId: string) {
    const unreadCount = await this.prisma.notification.count({
      where: { userId, isRead: false },
    });
    return { unreadCount };
  }

  async markAsRead(id: string, userId: string) {
    const existing = await this.prisma.notification.findFirst({
      where: { id, userId },
    });
    if (!existing) {
      throw new NotFoundException('Notification not found');
    }

    if (existing.isRead) return existing;

    return this.prisma.notification.update({
      where: { id },
      data: { isRead: true, readAt: new Date() },
    });
  }

  async markAllAsRead(userId: string) {
    const res = await this.prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true, readAt: new Date() },
    });
    return { updatedCount: res.count };
  }
}
