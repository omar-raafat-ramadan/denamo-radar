import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  PrioritizationDecision,
  ReasonType,
  RequestStatus,
  RequestType,
} from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { MailService } from '../mail/mail.service.js';
import { DeclineRequestDto } from './dto/decline-request.dto.js';
import { HodRejectRequestDto } from './dto/hod-reject-request.dto.js';
import { PrioritizeRequestDto } from './dto/prioritize-request.dto.js';
import { RequirementsReadinessDto } from './dto/requirements-readiness.dto.js';
import { TechnicalAssessmentDto } from './dto/technical-assessment.dto.js';
import { TriageRequestDto } from './dto/triage-request.dto.js';
import { RequestAccessService } from './request-access.service.js';
import { RequestNotificationsService } from './request-notifications.service.js';
import { RequestHistoryAction } from './requests.constants.js';
import { RequestsRepository } from './requests.repository.js';

/**
 * Intake and planning workflow stages: HOD approval/rejection, product/tech
 * triage, decline, technical assessment, prioritization, and requirements readiness.
 */
@Injectable()
export class RequestIntakeService {
  constructor(
    private readonly requestsRepository: RequestsRepository,
    private readonly mailService: MailService,
    private readonly access: RequestAccessService,
    private readonly notifications: RequestNotificationsService,
    private readonly i18n: I18nService,
  ) {}

  // ------------------------------------------------------------
  // MARK: HOD Approve & Reject
  // ------------------------------------------------------------
  async hodApprove(id: string, user: AuthenticatedUser) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    await this.access.assertCanPerformHodDecision(request, user);

    if (request.status !== RequestStatus.PENDING_HOD_APPROVAL) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotPendingHodApproval'),
      );
    }

    const now = new Date();
    const updated = await this.notifications.applyTransition(
      id,
      {
        status: RequestStatus.PENDING_TECH_REVIEW,
        hodApprovedAt: now,
        hodDecisionById: user.id,
        hodDecisionAt: now,
        currentOwnerId: null,
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.HOD_APPROVE,
        fromStatus: request.status,
      },
    );

    const techEmails = await this.requestsRepository.findTechReviewerEmails();
    const tracking = updated.trackingId ?? updated.id;
    await Promise.all([
      this.mailService.sendNotificationEmail(
        request.requester.email,
        `Request ${tracking} approved by HOD`,
        `Your request "${updated.title ?? tracking}" (${tracking}) has been approved by your department HOD and routed to Technology review.`,
      ),
      this.mailService.sendNotificationEmail(
        techEmails,
        `New request ${tracking} pending Technology review`,
        `Request "${updated.title ?? tracking}" (${tracking}) from ${request.department.name} has been approved by HOD and is ready for Technology review.`,
      ),
    ]);

    return {
      message: this.i18n.t('messages.requestHodApproved'),
      request: updated,
    };
  }

  async hodReject(
    id: string,
    user: AuthenticatedUser,
    dto: HodRejectRequestDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    await this.access.assertCanPerformHodDecision(request, user);

    if (request.status !== RequestStatus.PENDING_HOD_APPROVAL) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotPendingHodApproval'),
      );
    }

    const reason = await this.requestsRepository.findActiveReasonByIdAndType(
      dto.reasonId,
      ReasonType.HOD_REJECTION,
    );
    if (!reason) {
      throw new BadRequestException(
        this.i18n.t('errors.invalidHodRejectionReason'),
      );
    }

    const now = new Date();
    const comment = dto.comment?.trim() ?? null;
    const reasonText = comment ? `${reason.label} — ${comment}` : reason.label;

    const updated = await this.notifications.applyTransition(
      id,
      {
        status: RequestStatus.HOD_REJECTED,
        decisionReasonId: reason.id,
        decisionComment: comment,
        hodDecisionById: user.id,
        hodDecisionAt: now,
        currentOwnerId: request.requesterId,
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.HOD_REJECT,
        fromStatus: request.status,
        comment,
      },
    );

    const tracking = updated.trackingId ?? updated.id;
    await this.mailService.sendNotificationEmail(
      request.requester.email,
      `Request ${tracking} rejected by HOD`,
      `Your request "${updated.title ?? tracking}" (${tracking}) was rejected by your department HOD. Reason: ${reasonText}`,
    );

    return {
      message: this.i18n.t('messages.requestHodRejected'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Triage & Decline
  // ------------------------------------------------------------
  async triage(
    id: string,
    user: AuthenticatedUser,
    dto: TriageRequestDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.PENDING_TECH_REVIEW) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotPendingTechReview'),
      );
    }

    if (dto.gearModuleId) {
      const gearModule = await this.requestsRepository.findGearModuleById(
        dto.gearModuleId,
      );
      if (!gearModule || !gearModule.isActive) {
        throw new BadRequestException(this.i18n.t('errors.gearModuleInactive'));
      }
      if (
        gearModule.isOther &&
        !(dto.gearModuleOther?.trim() || request.gearModuleOther?.trim())
      ) {
        throw new BadRequestException(
          this.i18n.t('errors.gearModuleOtherRequired'),
        );
      }
    }

    const updated = await this.notifications.applyTransition(
      id,
      {
        status: RequestStatus.UNDER_ASSESSMENT,
        triagedById: user.id,
        triagedAt: new Date(),
        ...(dto.gearModuleId !== undefined
          ? { gearModuleId: dto.gearModuleId }
          : {}),
        ...(dto.gearModuleOther !== undefined
          ? { gearModuleOther: dto.gearModuleOther.trim() }
          : {}),
        ...(dto.technicalSeverity !== undefined
          ? { technicalSeverity: dto.technicalSeverity }
          : {}),
        ...(dto.assignedTeam !== undefined
          ? { assignedTeam: dto.assignedTeam.trim() }
          : {}),
        ...(dto.triageNotes !== undefined
          ? { triageNotes: dto.triageNotes.trim() }
          : {}),
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.TRIAGE,
        fromStatus: request.status,
        comment: dto.triageNotes?.trim() ?? null,
      },
    );

    return {
      message: this.i18n.t('messages.requestTriaged'),
      request: updated,
    };
  }

  async decline(
    id: string,
    user: AuthenticatedUser,
    dto: DeclineRequestDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    const isFeature = request.type === RequestType.FEATURE;
    const allowedDeclineStatuses: RequestStatus[] = isFeature
      ? [RequestStatus.PENDING_TECH_REVIEW, RequestStatus.UNDER_ASSESSMENT]
      : [
          RequestStatus.PENDING_TECH_REVIEW,
          RequestStatus.UNDER_ASSESSMENT,
          RequestStatus.IN_QA,
        ];

    if (!allowedDeclineStatuses.includes(request.status)) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotPendingTechReview'),
      );
    }

    const permissions = await this.access.getEffectivePermissions(user);
    const requiredPermission = isFeature
      ? Permission.REQUESTS_TRIAGE_PRODUCT
      : Permission.REQUESTS_TEST;

    if (!permissions.includes(requiredPermission)) {
      throw new ForbiddenException(
        this.i18n.t('errors.requestDeclineForbidden'),
      );
    }

    const expectedReasonType = isFeature
      ? ReasonType.FEATURE_DECLINE
      : ReasonType.DEFECT_DECLINE;

    const reason = await this.requestsRepository.findActiveReasonByIdAndType(
      dto.reasonId,
      expectedReasonType,
    );
    if (!reason) {
      throw new BadRequestException(this.i18n.t('errors.invalidDeclineReason'));
    }

    const nextStatus = isFeature
      ? RequestStatus.FEATURE_DECLINED
      : RequestStatus.DEFECT_DECLINED;
    const comment = dto.comment?.trim() ?? null;
    const reasonText = comment ? `${reason.label} — ${comment}` : reason.label;

    const updated = await this.notifications.applyTransition(
      id,
      {
        status: nextStatus,
        decisionReasonId: reason.id,
        decisionComment: comment,
        triagedById: user.id,
        triagedAt: new Date(),
        currentOwnerId: request.requesterId,
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.DECLINE,
        fromStatus: request.status,
        comment: reasonText,
      },
    );

    const tracking = updated.trackingId ?? updated.id;
    await this.mailService.sendNotificationEmail(
      request.requester.email,
      `Request ${tracking} declined`,
      `Your request "${updated.title ?? tracking}" (${tracking}) was declined during triage. Reason: ${reasonText}`,
    );

    return {
      message: this.i18n.t('messages.requestDeclined'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Technical Assessment
  // ------------------------------------------------------------
  async assess(
    id: string,
    user: AuthenticatedUser,
    dto: TechnicalAssessmentDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (
      request.status !== RequestStatus.UNDER_ASSESSMENT &&
      request.status !== RequestStatus.PENDING_TECH_REVIEW
    ) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotUnderAssessment'),
      );
    }

    if (
      request.type === RequestType.DEFECT &&
      dto.isReproducible === undefined
    ) {
      throw new BadRequestException(
        this.i18n.t('errors.reproducibilityRequiredForDefect'),
      );
    }

    const updated = await this.notifications.applyTransition(
      id,
      {
        status: RequestStatus.ASSESSED,
        isReproducible: dto.isReproducible ?? null,
        reproducibilityNotes: dto.reproducibilityNotes?.trim() ?? null,
        technicalImpact: dto.technicalImpact.trim(),
        technicalRisks: dto.technicalRisks?.trim() ?? null,
        technicalDependencies: dto.technicalDependencies?.trim() ?? null,
        estimatedEffort: dto.estimatedEffort.trim(),
        technicalSeverity: dto.technicalSeverity,
        assessedById: user.id,
        assessedAt: new Date(),
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.ASSESS,
        fromStatus: request.status,
        comment: dto.technicalImpact.trim(),
      },
    );

    return {
      message: this.i18n.t('messages.requestAssessed'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Prioritization & Requirements Readiness
  // ------------------------------------------------------------
  async prioritize(
    id: string,
    user: AuthenticatedUser,
    dto: PrioritizeRequestDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (
      request.status !== RequestStatus.ASSESSED &&
      request.status !== RequestStatus.DEFERRED
    ) {
      throw new BadRequestException(this.i18n.t('errors.requestNotAssessed'));
    }

    const permissions = await this.access.getEffectivePermissions(user);
    const canPrioritize =
      permissions.includes(Permission.REQUESTS_APPROVE_RELEASE) ||
      permissions.includes(Permission.REQUESTS_TRIAGE_PRODUCT);

    if (!canPrioritize) {
      throw new ForbiddenException(
        this.i18n.t('errors.prioritizationForbidden'),
      );
    }

    const now = new Date();
    const comment = dto.comment?.trim() ?? null;
    const tracking = request.trackingId ?? request.id;

    if (dto.decision === PrioritizationDecision.APPROVE) {
      if (!dto.priority) {
        throw new BadRequestException(
          this.i18n.t('errors.priorityRequiredOnApprove'),
        );
      }

      const updated = await this.notifications.applyTransition(
        id,
        {
          status: RequestStatus.APPROVED_FOR_PLANNING,
          priority: dto.priority,
          prioritizationDecision: PrioritizationDecision.APPROVE,
          prioritizedById: user.id,
          prioritizedAt: now,
          decisionComment: comment,
          deferralReason: null,
        },
        {
          actorId: user.id,
          action: RequestHistoryAction.PRIORITIZE_APPROVE,
          fromStatus: request.status,
          comment: comment ?? `Priority: ${dto.priority}`,
        },
      );

      return {
        message: this.i18n.t('messages.requestPrioritizedApproved'),
        request: updated,
      };
    }

    if (dto.decision === PrioritizationDecision.DEFER) {
      if (!dto.deferralReason?.trim()) {
        throw new BadRequestException(
          this.i18n.t('errors.deferralReasonRequired'),
        );
      }

      const deferralReason = dto.deferralReason.trim();
      const reasonText = comment
        ? `${deferralReason} — ${comment}`
        : deferralReason;

      const updated = await this.notifications.applyTransition(
        id,
        {
          status: RequestStatus.DEFERRED,
          ...(dto.priority ? { priority: dto.priority } : {}),
          prioritizationDecision: PrioritizationDecision.DEFER,
          prioritizedById: user.id,
          prioritizedAt: now,
          deferralReason,
          decisionComment: comment,
          currentOwnerId: request.requesterId,
        },
        {
          actorId: user.id,
          action: RequestHistoryAction.PRIORITIZE_DEFER,
          fromStatus: request.status,
          comment: reasonText,
        },
      );

      await this.mailService.sendNotificationEmail(
        request.requester.email,
        `Request ${tracking} deferred`,
        `Your request "${updated.title ?? tracking}" (${tracking}) has been deferred. Reason: ${reasonText}`,
      );

      return {
        message: this.i18n.t('messages.requestDeferred'),
        request: updated,
      };
    }

    // PrioritizationDecision.DECLINE
    if (!dto.reasonId) {
      throw new BadRequestException(
        this.i18n.t('errors.declineReasonRequired'),
      );
    }

    const isFeature = request.type === RequestType.FEATURE;
    const expectedReasonType = isFeature
      ? ReasonType.FEATURE_DECLINE
      : ReasonType.DEFECT_DECLINE;

    const reason = await this.requestsRepository.findActiveReasonByIdAndType(
      dto.reasonId,
      expectedReasonType,
    );
    if (!reason) {
      throw new BadRequestException(this.i18n.t('errors.invalidDeclineReason'));
    }

    const nextStatus = isFeature
      ? RequestStatus.FEATURE_DECLINED
      : RequestStatus.DEFECT_DECLINED;
    const reasonText = comment ? `${reason.label} — ${comment}` : reason.label;

    const updated = await this.notifications.applyTransition(
      id,
      {
        status: nextStatus,
        prioritizationDecision: PrioritizationDecision.DECLINE,
        prioritizedById: user.id,
        prioritizedAt: now,
        decisionReasonId: reason.id,
        decisionComment: comment,
        currentOwnerId: request.requesterId,
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.PRIORITIZE_DECLINE,
        fromStatus: request.status,
        comment: reasonText,
      },
    );

    await this.mailService.sendNotificationEmail(
      request.requester.email,
      `Request ${tracking} declined`,
      `Your request "${updated.title ?? tracking}" (${tracking}) has been declined. Reason: ${reasonText}`,
    );

    return {
      message: this.i18n.t('messages.requestDeclined'),
      request: updated,
    };
  }

  async finalizeRequirements(
    id: string,
    user: AuthenticatedUser,
    dto: RequirementsReadinessDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.APPROVED_FOR_PLANNING) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotApprovedForPlanning'),
      );
    }

    if (!dto.definitionOfReadyConfirmed) {
      throw new BadRequestException(
        this.i18n.t('errors.definitionOfReadyRequired'),
      );
    }

    const updated = await this.notifications.applyTransition(
      id,
      {
        status: RequestStatus.PLANNED,
        finalizedSpecification: dto.finalizedSpecification.trim(),
        acceptanceCriteria: dto.acceptanceCriteria.trim(),
        readinessDependencies: dto.readinessDependencies?.trim() ?? null,
        definitionOfReadyConfirmed: true,
        stakeholdersConsulted: dto.stakeholdersConsulted?.trim() ?? null,
        plannedById: user.id,
        plannedAt: new Date(),
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.FINALIZE_REQUIREMENTS,
        fromStatus: request.status,
      },
    );

    return {
      message: this.i18n.t('messages.requestPlanned'),
      request: updated,
    };
  }
}
