import { Injectable } from '@nestjs/common';
import {
  BusinessImpact,
  Prisma,
  RequestStatus,
  RequestType,
  Role,
} from '@prisma/client';
import { MailService } from '../mail/mail.service.js';
import { NotificationsService } from '../notifications/notifications.service.js';
import type {
  RequestHistoryAction,
  RequestHistoryInput,
} from './requests.constants.js';
import { RequestsRepository } from './requests.repository.js';

export interface WorkflowNotifiableRequest {
  id: string;
  type: RequestType;
  businessImpact: BusinessImpact | null;
  requesterId: string;
  currentOwnerId: string | null;
  approvingHodId: string | null;
  trackingId: string | null;
  title: string | null;
  status: RequestStatus;
}

/**
 * Shared transition and notification orchestration: commits status changes
 * atomically with `request_history`, then fans out in-app and email alerts.
 */
@Injectable()
export class RequestNotificationsService {
  constructor(
    private readonly requestsRepository: RequestsRepository,
    private readonly mailService: MailService,
    private readonly notificationsService: NotificationsService,
  ) {}

  async applyTransition(
    id: string,
    data: Prisma.RequestUncheckedUpdateInput & { status: RequestStatus },
    history: RequestHistoryInput,
  ) {
    const updated = await this.requestsRepository.transitionRequest(
      id,
      data,
      history,
    );
    await this.notifyWorkflowTransition(
      updated,
      history.actorId,
      history.action,
    );
    return updated;
  }

  async notifyWorkflowTransition(
    request: WorkflowNotifiableRequest,
    actorId: string,
    action?: RequestHistoryAction,
  ): Promise<void> {
    const recipients = new Set<string>([request.requesterId]);
    if (request.currentOwnerId) recipients.add(request.currentOwnerId);

    if (
      request.approvingHodId &&
      (request.status === RequestStatus.PENDING_HOD_APPROVAL ||
        (request.status === RequestStatus.PENDING_TECH_REVIEW &&
          request.type === RequestType.DEFECT &&
          request.businessImpact === BusinessImpact.CRITICAL))
    ) {
      recipients.add(request.approvingHodId);
    }

    const roleRecipients = await this.resolveRoleRecipients(request.status);
    for (const userId of roleRecipients) {
      recipients.add(userId);
    }

    recipients.delete(actorId);
    if (recipients.size === 0) return;

    const label = request.trackingId ?? request.title ?? 'Request';
    const statusLabel = request.status.replace(/_/g, ' ');
    const actionSuffix = action ? ` (${action.replace(/_/g, ' ')})` : '';

    await this.notificationsService.createManySafely(
      [...recipients].map((userId) => ({
        userId,
        requestId: request.id,
        title: `${label} updated`,
        message: `Status changed to ${statusLabel}${actionSuffix}.`,
        type: 'WORKFLOW',
      })),
    );
  }

  async notifyAfterSubmission(
    submitted: {
      id: string;
      trackingId: string | null;
      title: string | null;
      status: RequestStatus;
    },
    requesterEmail: string,
    hodEmail: string | null,
  ): Promise<void> {
    const tracking = submitted.trackingId ?? submitted.id;
    const notifications: Promise<unknown>[] = [
      this.mailService.sendNotificationEmail(
        requesterEmail,
        `Request ${tracking} submitted`,
        `Your request "${submitted.title ?? tracking}" (${tracking}) has been submitted with status ${submitted.status}.`,
      ),
    ];

    if (submitted.status === RequestStatus.PENDING_HOD_APPROVAL && hodEmail) {
      notifications.push(
        this.mailService.sendNotificationEmail(
          hodEmail,
          `Request ${tracking} requires your approval`,
          `Request "${submitted.title ?? tracking}" (${tracking}) has been submitted and is awaiting your HOD approval.`,
        ),
      );
    } else if (submitted.status === RequestStatus.PENDING_TECH_REVIEW) {
      const techEmails = await this.requestsRepository.findTechReviewerEmails();
      notifications.push(
        this.mailService.sendNotificationEmail(
          techEmails,
          `[CRITICAL DEFECT] ${tracking} routed directly to Technology`,
          `Critical defect "${submitted.title ?? tracking}" (${tracking}) bypassed HOD approval and requires immediate Technology review.`,
        ),
      );
      if (hodEmail) {
        notifications.push(
          this.mailService.sendNotificationEmail(
            hodEmail,
            `[CRITICAL DEFECT] ${tracking} expedited to Technology`,
            `Critical defect "${submitted.title ?? tracking}" (${tracking}) was expedited directly to Technology review.`,
          ),
        );
      }
    }

    await Promise.allSettled(notifications);
  }

  private async resolveRoleRecipients(
    status: RequestStatus,
  ): Promise<string[]> {
    if (typeof this.requestsRepository.findUserIdsByRoles !== 'function') {
      return [];
    }

    if (status === RequestStatus.PENDING_TECH_REVIEW) {
      return this.requestsRepository
        .findUserIdsByRoles([
          Role.PRODUCT_OWNER,
          Role.TECH_HOD,
          Role.ENGINEERING_MANAGER,
        ])
        .catch(() => []);
    }

    if (status === RequestStatus.IN_QA) {
      return this.requestsRepository
        .findUserIdsByRoles([Role.QA_ENGINEER])
        .catch(() => []);
    }

    if (status === RequestStatus.READY_FOR_RELEASE) {
      return this.requestsRepository
        .findUserIdsByRoles([Role.TECH_HOD, Role.ENGINEERING_MANAGER])
        .catch(() => []);
    }

    return [];
  }
}
