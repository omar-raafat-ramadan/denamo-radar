import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { PermissionsService } from '../auth/permissions/permissions.service.js';
import { NotificationsService } from '../notifications/notifications.service.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { RequestAccessService } from './request-access.service.js';
import { RequestsRepository } from './requests.repository.js';

@Injectable()
export class RequestCommentsService {
  constructor(
    private readonly requestsRepository: RequestsRepository,
    private readonly permissionsService: PermissionsService,
    private readonly notificationsService: NotificationsService,
    private readonly access: RequestAccessService,
    private readonly i18n: I18nService,
  ) {}

  async getComments(id: string, user: AuthenticatedUser) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    const permissions = await this.permissionsService.getPermissionsForRole(
      user.role,
    );
    const assignedDepartmentIds =
      await this.access.resolveAccessibleDepartmentIds(user);
    this.access.assertCanView(request, user, permissions, assignedDepartmentIds);

    return this.requestsRepository.findCommentsByRequestId(id);
  }

  async addComment(id: string, user: AuthenticatedUser, dto: CreateCommentDto) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    const permissions = await this.permissionsService.getPermissionsForRole(
      user.role,
    );
    const assignedDepartmentIds =
      await this.access.resolveAccessibleDepartmentIds(user);
    this.access.assertCanView(request, user, permissions, assignedDepartmentIds);

    const created = await this.requestsRepository.createComment({
      requestId: id,
      authorId: user.id,
      body: dto.body.trim(),
    });

    const recipients = new Set<string>([request.requesterId]);
    if (request.currentOwnerId) recipients.add(request.currentOwnerId);
    recipients.delete(user.id);

    const label = request.trackingId ?? request.title ?? 'Request';
    await this.notificationsService.createManySafely(
      [...recipients].map((userId) => ({
        userId,
        requestId: id,
        title: `New comment on ${label}`,
        message: dto.body.trim().slice(0, 140),
        type: 'COMMENT',
      })),
    );

    return created;
  }

  async deleteComment(id: string, commentId: string, user: AuthenticatedUser) {
    const comment = await this.requestsRepository.findCommentById(commentId);
    if (!comment || comment.requestId !== id) {
      throw new NotFoundException('Comment not found');
    }

    if (comment.authorId !== user.id && user.role !== 'ADMIN') {
      throw new ForbiddenException('You can only delete your own comments');
    }

    await this.requestsRepository.deleteComment(commentId);
    return { message: 'Comment deleted' };
  }
}
