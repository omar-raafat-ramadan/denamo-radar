import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  DevelopmentPlanType,
  QaResultStatus,
  RequestStatus,
  UatResultStatus,
} from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { MailService } from '../mail/mail.service.js';
import { ApproveReleaseDto } from './dto/approve-release.dto.js';
import { CloseRequestDto } from './dto/close-request.dto.js';
import { CompleteDevelopmentDto } from './dto/complete-development.dto.js';
import { QaFailDto } from './dto/qa-fail.dto.js';
import { QaPassDto } from './dto/qa-pass.dto.js';
import { RecordReleaseDto } from './dto/record-release.dto.js';
import { ScheduleDevelopmentDto } from './dto/schedule-development.dto.js';
import { UatApproveDto } from './dto/uat-approve.dto.js';
import { UatRejectDto } from './dto/uat-reject.dto.js';
import { RequestAccessService } from './request-access.service.js';
import { RequestNotificationsService } from './request-notifications.service.js';
import { RequestHistoryAction } from './requests.constants.js';
import { RequestsRepository } from './requests.repository.js';

/**
 * Delivery workflow stages: development scheduling and execution, QA
 * verification, business UAT, production release, and closure.
 */
@Injectable()
export class RequestDeliveryService {
  constructor(
    private readonly requestsRepository: RequestsRepository,
    private readonly mailService: MailService,
    private readonly access: RequestAccessService,
    private readonly notifications: RequestNotificationsService,
    private readonly i18n: I18nService,
  ) {}

  // ------------------------------------------------------------
  // MARK: Development Scheduling & Implementation
  // ------------------------------------------------------------
  async scheduleDevelopment(
    id: string,
    user: AuthenticatedUser,
    dto: ScheduleDevelopmentDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (
      request.status !== RequestStatus.APPROVED_FOR_PLANNING &&
      request.status !== RequestStatus.PLANNED
    ) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotEligibleForScheduling'),
      );
    }

    if (
      dto.developmentPlanType === DevelopmentPlanType.SPRINT &&
      !dto.sprintName?.trim()
    ) {
      throw new BadRequestException(this.i18n.t('errors.sprintNameRequired'));
    }

    if (dto.assignedDeveloperId) {
      const developer = await this.requestsRepository.findActiveDeveloperById(
        dto.assignedDeveloperId,
      );
      if (!developer) {
        throw new BadRequestException(
          this.i18n.t('errors.invalidDeveloperAssignee'),
        );
      }
    }

    const scheduleComment =
      dto.developmentPlanType === DevelopmentPlanType.SPRINT
        ? `Scheduled in ${dto.sprintName!.trim()}`
        : 'Scheduled in Backlog';

    // Scheduling keeps the current status; it is still recorded as a decision in history.
    const updated = await this.notifications.applyTransition(
      id,
      {
        status: request.status,
        developmentPlanType: dto.developmentPlanType,
        sprintName:
          dto.developmentPlanType === DevelopmentPlanType.SPRINT
            ? dto.sprintName!.trim()
            : null,
        targetStartDate: dto.targetStartDate
          ? new Date(dto.targetStartDate)
          : null,
        targetCompletionDate: dto.targetCompletionDate
          ? new Date(dto.targetCompletionDate)
          : null,
        developmentNotes: dto.developmentNotes?.trim() ?? null,
        assignedDeveloperId:
          dto.assignedDeveloperId ?? request.assignedDeveloperId,
        currentOwnerId: dto.assignedDeveloperId ?? request.currentOwnerId,
        scheduledById: user.id,
        scheduledAt: new Date(),
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.SCHEDULE_DEVELOPMENT,
        fromStatus: request.status,
        comment: scheduleComment,
      },
    );

    return {
      message: this.i18n.t('messages.requestScheduledForDevelopment'),
      request: updated,
    };
  }

  async startDevelopment(id: string, user: AuthenticatedUser) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.PLANNED) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotEligibleForDevelopment'),
      );
    }

    await this.access.assertAssignedDeveloperOrManager(
      request.assignedDeveloperId,
      user,
    );

    const updated = await this.notifications.applyTransition(
      id,
      {
        status: RequestStatus.IN_PROGRESS,
        assignedDeveloperId: request.assignedDeveloperId ?? user.id,
        currentOwnerId: user.id,
        developmentStartedAt: new Date(),
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.START_DEVELOPMENT,
        fromStatus: request.status,
      },
    );

    return {
      message: this.i18n.t('messages.developmentStarted'),
      request: updated,
    };
  }

  async completeDevelopment(
    id: string,
    user: AuthenticatedUser,
    dto: CompleteDevelopmentDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.IN_PROGRESS) {
      throw new BadRequestException(this.i18n.t('errors.requestNotInProgress'));
    }

    await this.access.assertAssignedDeveloperOrManager(
      request.assignedDeveloperId,
      user,
    );

    if (!dto.implementationCompleted) {
      throw new BadRequestException(
        this.i18n.t('errors.implementationNotCompleted'),
      );
    }

    if (!dto.codeReviewCompleted) {
      throw new BadRequestException(
        this.i18n.t('errors.codeReviewNotCompleted'),
      );
    }

    const updated = await this.notifications.applyTransition(
      id,
      {
        status: RequestStatus.IN_QA,
        implementationCompleted: true,
        implementationNotes: dto.implementationNotes?.trim() ?? null,
        pullRequestUrl: dto.pullRequestUrl?.trim() ?? null,
        codeReviewCompleted: true,
        codeReviewNotes: dto.codeReviewNotes?.trim() ?? null,
        developmentCompletedAt: new Date(),
        currentOwnerId: null,
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.COMPLETE_DEVELOPMENT,
        fromStatus: request.status,
        comment: dto.implementationNotes?.trim() ?? null,
      },
    );

    const qaEmails = await this.requestsRepository.findQaEngineerEmails();
    if (qaEmails.length > 0) {
      const tracking = updated.trackingId ?? updated.id;
      await this.mailService.sendNotificationEmail(
        qaEmails,
        `Request ${tracking} ready for QA testing`,
        `Development and code review are complete for "${updated.title ?? tracking}" (${tracking}). The request is now in the QA queue.`,
      );
    }

    return {
      message: this.i18n.t('messages.developmentCompletedHandedToQa'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: QA Verification
  // ------------------------------------------------------------
  async passQaVerification(
    id: string,
    user: AuthenticatedUser,
    dto: QaPassDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.IN_QA) {
      throw new BadRequestException(this.i18n.t('errors.requestNotInQa'));
    }

    if (!dto.acceptanceCriteriaVerified) {
      throw new BadRequestException(
        this.i18n.t('errors.acceptanceCriteriaNotVerified'),
      );
    }

    if (!dto.regressionTestingCompleted) {
      throw new BadRequestException(
        this.i18n.t('errors.regressionTestingNotCompleted'),
      );
    }

    const updated =
      await this.requestsRepository.recordQaResultAndUpdateRequest(
        id,
        {
          testedById: user.id,
          status: QaResultStatus.PASSED,
          acceptanceCriteriaVerified: true,
          regressionTestingCompleted: true,
          notes: dto.notes?.trim() ?? null,
        },
        {
          status: RequestStatus.PENDING_UAT,
          currentOwnerId: request.requesterId,
        },
        {
          actorId: user.id,
          action: RequestHistoryAction.QA_PASS,
          fromStatus: request.status,
          comment: dto.notes?.trim() ?? null,
        },
      );
    await this.notifications.notifyWorkflowTransition(
      updated,
      user.id,
      RequestHistoryAction.QA_PASS,
    );

    const tracking = updated.trackingId ?? updated.id;
    await this.mailService.sendNotificationEmail(
      request.requester.email,
      `Request ${tracking} passed QA and is ready for UAT`,
      `Your request "${updated.title ?? tracking}" (${tracking}) passed QA verification and is now Pending UAT.`,
    );

    return {
      message: this.i18n.t('messages.qaPassedMovedToUat'),
      request: updated,
    };
  }

  async failQaVerification(
    id: string,
    user: AuthenticatedUser,
    dto: QaFailDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.IN_QA) {
      throw new BadRequestException(this.i18n.t('errors.requestNotInQa'));
    }

    const updated =
      await this.requestsRepository.recordQaResultAndUpdateRequest(
        id,
        {
          testedById: user.id,
          status: QaResultStatus.FAILED,
          acceptanceCriteriaVerified: false,
          regressionTestingCompleted: false,
          failureDetails: dto.failureDetails.trim(),
          notes: dto.notes?.trim() ?? null,
        },
        {
          status: RequestStatus.IN_PROGRESS,
          currentOwnerId: request.assignedDeveloperId,
          implementationCompleted: false,
          codeReviewCompleted: false,
        },
        {
          actorId: user.id,
          action: RequestHistoryAction.QA_FAIL,
          fromStatus: request.status,
          comment: dto.failureDetails.trim(),
        },
      );
    await this.notifications.notifyWorkflowTransition(
      updated,
      user.id,
      RequestHistoryAction.QA_FAIL,
    );

    if (request.assignedDeveloper?.email) {
      const tracking = updated.trackingId ?? updated.id;
      await this.mailService.sendNotificationEmail(
        request.assignedDeveloper.email,
        `Request ${tracking} failed QA verification`,
        `Request "${updated.title ?? tracking}" (${tracking}) failed QA and was returned to In Progress for rework. Failure details: ${dto.failureDetails.trim()}`,
      );
    }

    return {
      message: this.i18n.t('messages.qaFailedReturnedToDevelopment'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Business UAT
  // ------------------------------------------------------------
  async approveUat(id: string, user: AuthenticatedUser, dto: UatApproveDto) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.PENDING_UAT) {
      throw new BadRequestException(this.i18n.t('errors.requestNotPendingUat'));
    }

    await this.access.assertCanPerformUat(request, user);

    const updated =
      await this.requestsRepository.recordUatResultAndUpdateRequest(
        id,
        {
          decidedById: user.id,
          status: UatResultStatus.APPROVED,
          feedback: dto.feedback?.trim() ?? null,
        },
        {
          status: RequestStatus.READY_FOR_RELEASE,
          uatApprovedById: user.id,
          uatApprovedAt: new Date(),
          currentOwnerId: null,
        },
        {
          actorId: user.id,
          action: RequestHistoryAction.UAT_APPROVE,
          fromStatus: request.status,
          comment: dto.feedback?.trim() ?? null,
        },
      );
    await this.notifications.notifyWorkflowTransition(
      updated,
      user.id,
      RequestHistoryAction.UAT_APPROVE,
    );

    const techEmails = await this.requestsRepository.findTechReviewerEmails();
    if (techEmails.length > 0) {
      const tracking = updated.trackingId ?? updated.id;
      await this.mailService.sendNotificationEmail(
        techEmails,
        `Request ${tracking} approved in UAT — Ready for Release`,
        `Business UAT was approved for "${updated.title ?? tracking}" (${tracking}). The request is now Ready for Release.`,
      );
    }

    return {
      message: this.i18n.t('messages.uatApprovedReadyForRelease'),
      request: updated,
    };
  }

  async rejectUat(id: string, user: AuthenticatedUser, dto: UatRejectDto) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.PENDING_UAT) {
      throw new BadRequestException(this.i18n.t('errors.requestNotPendingUat'));
    }

    await this.access.assertCanPerformUat(request, user);

    const updated =
      await this.requestsRepository.recordUatResultAndUpdateRequest(
        id,
        {
          decidedById: user.id,
          status: UatResultStatus.REJECTED,
          feedback: dto.feedback.trim(),
        },
        {
          status: RequestStatus.IN_PROGRESS,
          currentOwnerId: request.assignedDeveloperId,
          implementationCompleted: false,
          codeReviewCompleted: false,
        },
        {
          actorId: user.id,
          action: RequestHistoryAction.UAT_REJECT,
          fromStatus: request.status,
          comment: dto.feedback.trim(),
        },
      );
    await this.notifications.notifyWorkflowTransition(
      updated,
      user.id,
      RequestHistoryAction.UAT_REJECT,
    );

    if (request.assignedDeveloper?.email) {
      const tracking = updated.trackingId ?? updated.id;
      await this.mailService.sendNotificationEmail(
        request.assignedDeveloper.email,
        `Request ${tracking} rejected in Business UAT`,
        `Request "${updated.title ?? tracking}" (${tracking}) was rejected in Business UAT and returned to In Progress. Feedback: ${dto.feedback.trim()}`,
      );
    }

    return {
      message: this.i18n.t('messages.uatRejectedReturnedToDevelopment'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Production Release & Closure
  // ------------------------------------------------------------
  async approveRelease(
    id: string,
    user: AuthenticatedUser,
    dto: ApproveReleaseDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.READY_FOR_RELEASE) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotReadyForRelease'),
      );
    }

    const latestQa = request.qaResults[request.qaResults.length - 1];
    if (!latestQa || latestQa.status !== QaResultStatus.PASSED) {
      throw new BadRequestException(
        this.i18n.t('errors.qaVerificationRequiredForRelease'),
      );
    }

    const latestUat = request.uatResults[request.uatResults.length - 1];
    if (!latestUat || latestUat.status !== UatResultStatus.APPROVED) {
      throw new BadRequestException(
        this.i18n.t('errors.uatApprovalRequiredForRelease'),
      );
    }

    // Release authorization does not change status; it is recorded as a decision.
    const updated = await this.notifications.applyTransition(
      id,
      {
        status: request.status,
        releaseApprovedById: user.id,
        releaseApprovedAt: new Date(),
        releaseApprovalNotes: dto.notes?.trim() ?? null,
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.APPROVE_RELEASE,
        fromStatus: request.status,
        comment: dto.notes?.trim() ?? null,
      },
    );

    return {
      message: this.i18n.t('messages.releaseApproved'),
      request: updated,
    };
  }

  async recordRelease(
    id: string,
    user: AuthenticatedUser,
    dto: RecordReleaseDto,
  ) {
    const permissions = await this.access.getEffectivePermissions(user);
    if (
      !permissions.includes(Permission.REQUESTS_APPROVE_RELEASE) &&
      !permissions.includes(Permission.REQUESTS_ASSESS_TECHNICAL)
    ) {
      throw new ForbiddenException(
        this.i18n.t('errors.releaseRecordForbidden'),
      );
    }

    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.READY_FOR_RELEASE) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotReadyForRelease'),
      );
    }

    if (!request.releaseApprovedAt) {
      throw new BadRequestException(
        this.i18n.t('errors.releaseAuthorizationRequired'),
      );
    }

    const deploymentDate = dto.deploymentDate
      ? new Date(dto.deploymentDate)
      : new Date();
    const version = dto.releaseVersion.trim();
    const notes = dto.releaseNotes?.trim() ?? null;

    const updated = await this.notifications.applyTransition(
      id,
      {
        status: RequestStatus.RELEASED,
        releaseVersion: version,
        releaseNotes: notes,
        releasedAt: deploymentDate,
        releasedById: user.id,
        currentOwnerId: request.requesterId,
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.RECORD_RELEASE,
        fromStatus: request.status,
        comment: notes ? `${version} — ${notes}` : version,
      },
    );

    const tracking = updated.trackingId ?? updated.id;
    await this.mailService.sendNotificationEmail(
      request.requester.email,
      `Request ${tracking} released to production (${version})`,
      `Your request "${updated.title ?? tracking}" (${tracking}) has been released to production in version ${version} on ${deploymentDate.toISOString()}.`,
    );

    return {
      message: this.i18n.t('messages.requestReleased'),
      request: updated,
    };
  }

  async closeRequest(
    id: string,
    user: AuthenticatedUser,
    dto: CloseRequestDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.RELEASED) {
      throw new BadRequestException(this.i18n.t('errors.requestNotReleased'));
    }

    const isOwner = request.requesterId === user.id;
    if (!isOwner) {
      const permissions = await this.access.getEffectivePermissions(user);
      const isTechRep =
        permissions.includes(Permission.REQUESTS_APPROVE_RELEASE) ||
        permissions.includes(Permission.REQUESTS_ASSESS_TECHNICAL) ||
        permissions.includes(Permission.REQUESTS_TRIAGE_PRODUCT);

      if (!isTechRep) {
        throw new ForbiddenException(
          this.i18n.t('errors.closeRequestForbidden'),
        );
      }
    }

    if (!dto.productionVerified) {
      throw new BadRequestException(
        this.i18n.t('errors.productionVerificationRequired'),
      );
    }

    if (!request.releaseVersion || !request.releasedAt) {
      throw new BadRequestException(
        this.i18n.t('errors.releaseInfoRequiredForClosure'),
      );
    }

    const updated = await this.notifications.applyTransition(
      id,
      {
        status: RequestStatus.CLOSED,
        productionVerified: true,
        productionVerificationNotes:
          dto.productionVerificationNotes?.trim() ?? null,
        closedById: user.id,
        closedAt: new Date(),
        currentOwnerId: null,
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.CLOSE,
        fromStatus: request.status,
        comment: dto.productionVerificationNotes?.trim() ?? null,
      },
    );

    return {
      message: this.i18n.t('messages.requestClosed'),
      request: updated,
    };
  }
}
