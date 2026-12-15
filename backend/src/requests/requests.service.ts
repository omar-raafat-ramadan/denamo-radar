import fs from 'node:fs/promises';
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  BusinessImpact,
  DevelopmentPlanType,
  PrioritizationDecision,
  Prisma,
  QaResultStatus,
  ReasonType,
  RequestStatus,
  RequestType,
  Role,
  UatResultStatus,
} from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { PermissionsService } from '../auth/permissions/permissions.service.js';
import { MailService } from '../mail/mail.service.js';
import { NotificationsService } from '../notifications/notifications.service.js';
import { ApproveReleaseDto } from './dto/approve-release.dto.js';
import { CloseRequestDto } from './dto/close-request.dto.js';
import { CompleteDevelopmentDto } from './dto/complete-development.dto.js';
import { CreateRequestDto } from './dto/create-request.dto.js';
import { DeclineRequestDto } from './dto/decline-request.dto.js';
import { HodRejectRequestDto } from './dto/hod-reject-request.dto.js';
import { PrioritizeRequestDto } from './dto/prioritize-request.dto.js';
import { QaFailDto } from './dto/qa-fail.dto.js';
import { QaPassDto } from './dto/qa-pass.dto.js';
import { QueryRequestsDto } from './dto/query-requests.dto.js';
import { RecordReleaseDto } from './dto/record-release.dto.js';
import { RequirementsReadinessDto } from './dto/requirements-readiness.dto.js';
import { ScheduleDevelopmentDto } from './dto/schedule-development.dto.js';
import { TechnicalAssessmentDto } from './dto/technical-assessment.dto.js';
import { TriageRequestDto } from './dto/triage-request.dto.js';
import { UatApproveDto } from './dto/uat-approve.dto.js';
import { UatRejectDto } from './dto/uat-reject.dto.js';
import { UpdateRequestDto } from './dto/update-request.dto.js';
import { RequestAccessService } from './request-access.service.js';
import {
  RequestHistoryAction,
  type RequestHistoryInput,
} from './requests.constants.js';
import { RequestsRepository } from './requests.repository.js';
import {
  computeAvailableActions,
  resolveInitialSubmissionRoute,
  validateRequestForSubmission,
} from './requests.validator.js';

@Injectable()
export class RequestsService {
  constructor(
    private readonly requestsRepository: RequestsRepository,
    private readonly permissionsService: PermissionsService,
    private readonly mailService: MailService,
    private readonly notificationsService: NotificationsService,
    private readonly access: RequestAccessService,
    private readonly i18n: I18nService,
  ) {}

  // ------------------------------------------------------------
  // MARK: Form Context
  // ------------------------------------------------------------
  async getFormContext(user: AuthenticatedUser) {
    const context = await this.requestsRepository.findRequesterContext(user.id);
    if (!context) {
      throw new NotFoundException(this.i18n.t('errors.userNotFound'));
    }

    return {
      requester: {
        id: context.id,
        name: context.name,
        email: context.email,
      },
      department: {
        id: context.department.id,
        name: context.department.name,
      },
      approvingHod: context.department.hod,
    };
  }

  // ------------------------------------------------------------
  // MARK: Create Request / Draft
  // ------------------------------------------------------------
  async create(user: AuthenticatedUser, dto: CreateRequestDto) {
    const context = await this.requestsRepository.findRequesterContext(user.id);
    if (!context) {
      throw new NotFoundException(this.i18n.t('errors.userNotFound'));
    }

    const gearModule = dto.gearModuleId
      ? await this.requestsRepository.findGearModuleById(dto.gearModuleId)
      : null;

    if (dto.gearModuleId && (!gearModule || !gearModule.isActive)) {
      throw new BadRequestException(this.i18n.t('errors.gearModuleInactive'));
    }

    const baseData: Omit<
      Prisma.RequestUncheckedCreateInput,
      'status' | 'trackingId' | 'submittedAt' | 'currentOwnerId'
    > = {
      type: dto.type,
      requesterId: context.id,
      departmentId: context.departmentId,
      approvingHodId: context.department.hodId,
      gearModuleId: dto.gearModuleId ?? null,
      gearModuleOther: dto.gearModuleOther?.trim() ?? null,
      title: dto.title?.trim() ?? null,
      businessImpact: dto.businessImpact ?? null,
      relatedRecordId: dto.relatedRecordId?.trim() ?? null,
      additionalNotes: dto.additionalNotes?.trim() ?? null,
      affectedScreen: dto.affectedScreen?.trim() ?? null,
      stepsToReproduce: dto.stepsToReproduce?.trim() ?? null,
      actualResult: dto.actualResult?.trim() ?? null,
      expectedResult: dto.expectedResult?.trim() ?? null,
      issueFrequency: dto.issueFrequency?.trim() ?? null,
      whoIsAffected: dto.whoIsAffected?.trim() ?? null,
      deviceBrowser: dto.deviceBrowser?.trim() ?? null,
      workaroundAvailable: dto.workaroundAvailable ?? null,
      workaroundDescription: dto.workaroundDescription?.trim() ?? null,
      currentProcessPainPoint: dto.currentProcessPainPoint?.trim() ?? null,
      requestedFunctionality: dto.requestedFunctionality?.trim() ?? null,
      expectedBusinessOutcome: dto.expectedBusinessOutcome?.trim() ?? null,
      affectedDepartments: dto.affectedDepartments ?? [],
      affectedDepartmentsOther: dto.affectedDepartmentsOther?.trim() ?? null,
      preferredDeliveryDate: dto.preferredDeliveryDate
        ? new Date(dto.preferredDeliveryDate)
        : null,
      businessDeadlineReason: dto.businessDeadlineReason?.trim() ?? null,
    };

    if (!dto.submit) {
      const draft = await this.requestsRepository.createDraft({
        ...baseData,
        status: RequestStatus.DRAFT,
        currentOwnerId: context.id,
      });

      return {
        message: this.i18n.t('messages.requestDraftSaved'),
        request: draft,
      };
    }

    validateRequestForSubmission(
      {
        type: dto.type,
        gearModuleId: baseData.gearModuleId ?? null,
        gearModuleOther: baseData.gearModuleOther ?? null,
        title: baseData.title ?? null,
        businessImpact: dto.businessImpact ?? null,
        affectedScreen: baseData.affectedScreen ?? null,
        stepsToReproduce: baseData.stepsToReproduce ?? null,
        actualResult: baseData.actualResult ?? null,
        expectedResult: baseData.expectedResult ?? null,
        issueFrequency: baseData.issueFrequency ?? null,
        whoIsAffected: baseData.whoIsAffected ?? null,
        deviceBrowser: baseData.deviceBrowser ?? null,
        workaroundAvailable: dto.workaroundAvailable ?? null,
        workaroundDescription: baseData.workaroundDescription ?? null,
        currentProcessPainPoint: baseData.currentProcessPainPoint ?? null,
        requestedFunctionality: baseData.requestedFunctionality ?? null,
        expectedBusinessOutcome: baseData.expectedBusinessOutcome ?? null,
        affectedDepartments: dto.affectedDepartments ?? [],
      },
      gearModule,
      0,
      this.i18n,
    );

    const route = resolveInitialSubmissionRoute(
      dto.type,
      dto.businessImpact!,
      context.department.hodId,
    );

    const submitted = await this.requestsRepository.createAndSubmit(
      dto.type,
      {
        ...baseData,
        status: route.status,
        currentOwnerId: route.currentOwnerId,
      },
      { actorId: user.id, action: RequestHistoryAction.SUBMIT, fromStatus: null },
    );

    await this.notifyAfterSubmission(
      submitted,
      context.email,
      context.department.hod?.email ?? null,
    );

    return {
      message: this.i18n.t('messages.requestSubmitted'),
      request: submitted,
    };
  }

  // ------------------------------------------------------------
  // MARK: Submit Draft
  // ------------------------------------------------------------
  async submit(id: string, user: AuthenticatedUser) {
    const existing = await this.requestsRepository.findRawWithAttachments(id);
    if (!existing) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (existing.requesterId !== user.id) {
      throw new ForbiddenException(this.i18n.t('errors.requestEditForbidden'));
    }

    if (existing.status !== RequestStatus.DRAFT) {
      throw new BadRequestException(
        this.i18n.t('errors.requestAlreadySubmitted'),
      );
    }

    validateRequestForSubmission(
      existing,
      existing.gearModule,
      existing.attachments.length,
      this.i18n,
    );

    const effectiveHodId =
      existing.department?.hodId ?? existing.approvingHodId ?? null;

    const route = resolveInitialSubmissionRoute(
      existing.type,
      existing.businessImpact!,
      effectiveHodId,
    );

    const submitted = await this.requestsRepository.submitDraft(
      existing.id,
      existing.type,
      route.status,
      route.currentOwnerId,
      effectiveHodId,
    );

    await this.recordHistory(
      submitted.id,
      user.id,
      'SUBMIT',
      RequestStatus.DRAFT,
      submitted.status,
    );

    const requesterEmail = existing.requester?.email ?? user.email;
    const hodEmail =
      submitted.approvingHod?.email ?? existing.department?.hod?.email ?? null;

    await this.notifyAfterSubmission(submitted, requesterEmail, hodEmail);

    return {
      message: this.i18n.t('messages.requestSubmitted'),
      request: submitted,
    };
  }

  // ------------------------------------------------------------
  // MARK: Edit Request
  // ------------------------------------------------------------
  async update(id: string, user: AuthenticatedUser, dto: UpdateRequestDto) {
    const existing = await this.requestsRepository.findRawWithAttachments(id);
    if (!existing) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    this.access.assertCanEdit(existing, user);

    let nextGearModule = existing.gearModule;
    if (dto.gearModuleId !== undefined) {
      if (dto.gearModuleId === null) {
        nextGearModule = null;
      } else {
        const found = await this.requestsRepository.findGearModuleById(
          dto.gearModuleId,
        );
        if (!found || !found.isActive) {
          throw new BadRequestException(
            this.i18n.t('errors.gearModuleInactive'),
          );
        }
        nextGearModule = found;
      }
    }

    const merged = {
      type: existing.type,
      gearModuleId:
        dto.gearModuleId !== undefined ? dto.gearModuleId : existing.gearModuleId,
      gearModuleOther:
        dto.gearModuleOther !== undefined
          ? (dto.gearModuleOther?.trim() ?? null)
          : existing.gearModuleOther,
      title:
        dto.title !== undefined ? (dto.title?.trim() ?? null) : existing.title,
      businessImpact:
        dto.businessImpact !== undefined
          ? dto.businessImpact
          : existing.businessImpact,
      affectedScreen:
        dto.affectedScreen !== undefined
          ? (dto.affectedScreen?.trim() ?? null)
          : existing.affectedScreen,
      stepsToReproduce:
        dto.stepsToReproduce !== undefined
          ? (dto.stepsToReproduce?.trim() ?? null)
          : existing.stepsToReproduce,
      actualResult:
        dto.actualResult !== undefined
          ? (dto.actualResult?.trim() ?? null)
          : existing.actualResult,
      expectedResult:
        dto.expectedResult !== undefined
          ? (dto.expectedResult?.trim() ?? null)
          : existing.expectedResult,
      issueFrequency:
        dto.issueFrequency !== undefined
          ? (dto.issueFrequency?.trim() ?? null)
          : existing.issueFrequency,
      whoIsAffected:
        dto.whoIsAffected !== undefined
          ? (dto.whoIsAffected?.trim() ?? null)
          : existing.whoIsAffected,
      deviceBrowser:
        dto.deviceBrowser !== undefined
          ? (dto.deviceBrowser?.trim() ?? null)
          : existing.deviceBrowser,
      workaroundAvailable:
        dto.workaroundAvailable !== undefined
          ? dto.workaroundAvailable
          : existing.workaroundAvailable,
      workaroundDescription:
        dto.workaroundDescription !== undefined
          ? (dto.workaroundDescription?.trim() ?? null)
          : existing.workaroundDescription,
      currentProcessPainPoint:
        dto.currentProcessPainPoint !== undefined
          ? (dto.currentProcessPainPoint?.trim() ?? null)
          : existing.currentProcessPainPoint,
      requestedFunctionality:
        dto.requestedFunctionality !== undefined
          ? (dto.requestedFunctionality?.trim() ?? null)
          : existing.requestedFunctionality,
      expectedBusinessOutcome:
        dto.expectedBusinessOutcome !== undefined
          ? (dto.expectedBusinessOutcome?.trim() ?? null)
          : existing.expectedBusinessOutcome,
      affectedDepartments:
        dto.affectedDepartments !== undefined
          ? dto.affectedDepartments
          : existing.affectedDepartments,
    };

    // Submitted requests must continue to satisfy full submission validation
    if (existing.status !== RequestStatus.DRAFT) {
      validateRequestForSubmission(
        merged,
        nextGearModule,
        existing.attachments.length,
        this.i18n,
      );
    }

    const updateData: Prisma.RequestUncheckedUpdateInput = {
      ...(dto.gearModuleId !== undefined
        ? { gearModuleId: dto.gearModuleId }
        : {}),
      ...(dto.gearModuleOther !== undefined
        ? { gearModuleOther: dto.gearModuleOther?.trim() ?? null }
        : {}),
      ...(dto.title !== undefined ? { title: dto.title?.trim() ?? null } : {}),
      ...(dto.businessImpact !== undefined
        ? { businessImpact: dto.businessImpact }
        : {}),
      ...(dto.relatedRecordId !== undefined
        ? { relatedRecordId: dto.relatedRecordId?.trim() ?? null }
        : {}),
      ...(dto.additionalNotes !== undefined
        ? { additionalNotes: dto.additionalNotes?.trim() ?? null }
        : {}),
      ...(dto.affectedScreen !== undefined
        ? { affectedScreen: dto.affectedScreen?.trim() ?? null }
        : {}),
      ...(dto.stepsToReproduce !== undefined
        ? { stepsToReproduce: dto.stepsToReproduce?.trim() ?? null }
        : {}),
      ...(dto.actualResult !== undefined
        ? { actualResult: dto.actualResult?.trim() ?? null }
        : {}),
      ...(dto.expectedResult !== undefined
        ? { expectedResult: dto.expectedResult?.trim() ?? null }
        : {}),
      ...(dto.issueFrequency !== undefined
        ? { issueFrequency: dto.issueFrequency?.trim() ?? null }
        : {}),
      ...(dto.whoIsAffected !== undefined
        ? { whoIsAffected: dto.whoIsAffected?.trim() ?? null }
        : {}),
      ...(dto.deviceBrowser !== undefined
        ? { deviceBrowser: dto.deviceBrowser?.trim() ?? null }
        : {}),
      ...(dto.workaroundAvailable !== undefined
        ? { workaroundAvailable: dto.workaroundAvailable }
        : {}),
      ...(dto.workaroundDescription !== undefined
        ? { workaroundDescription: dto.workaroundDescription?.trim() ?? null }
        : {}),
      ...(dto.currentProcessPainPoint !== undefined
        ? {
            currentProcessPainPoint:
              dto.currentProcessPainPoint?.trim() ?? null,
          }
        : {}),
      ...(dto.requestedFunctionality !== undefined
        ? { requestedFunctionality: dto.requestedFunctionality?.trim() ?? null }
        : {}),
      ...(dto.expectedBusinessOutcome !== undefined
        ? {
            expectedBusinessOutcome:
              dto.expectedBusinessOutcome?.trim() ?? null,
          }
        : {}),
      ...(dto.affectedDepartments !== undefined
        ? { affectedDepartments: dto.affectedDepartments }
        : {}),
      ...(dto.affectedDepartmentsOther !== undefined
        ? {
            affectedDepartmentsOther:
              dto.affectedDepartmentsOther?.trim() ?? null,
          }
        : {}),
      ...(dto.preferredDeliveryDate !== undefined
        ? {
            preferredDeliveryDate: dto.preferredDeliveryDate
              ? new Date(dto.preferredDeliveryDate)
              : null,
          }
        : {}),
      ...(dto.businessDeadlineReason !== undefined
        ? { businessDeadlineReason: dto.businessDeadlineReason?.trim() ?? null }
        : {}),
    };

    // If a submitted normal defect is escalated to CRITICAL before HOD approval,
    // route it directly to Pending Tech Review per US-016.
    const escalatedToCritical =
      existing.status === RequestStatus.PENDING_HOD_APPROVAL &&
      existing.type === RequestType.DEFECT &&
      merged.businessImpact === 'CRITICAL';

    if (escalatedToCritical) {
      updateData.status = RequestStatus.PENDING_TECH_REVIEW;
      updateData.currentOwnerId = null;
    }

    const escalated = await this.applyTransition(
      id,
      {
        ...updateData,
        status: RequestStatus.PENDING_TECH_REVIEW,
        currentOwnerId: null,
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.CRITICAL_ESCALATION,
        fromStatus: existing.status,
      },
    );

    if (escalatedToCritical) {
      await this.recordHistory(
        id,
        user.id,
        'ESCALATE_CRITICAL',
        RequestStatus.PENDING_HOD_APPROVAL,
        RequestStatus.PENDING_TECH_REVIEW,
      );
      const techEmails = await this.requestsRepository.findTechReviewerEmails();
      const tracking = updated.trackingId ?? updated.id;
      const hodEmail =
        updated.approvingHod?.email ?? existing.department?.hod?.email ?? null;
      const notifications: Promise<unknown>[] = [
        this.mailService.sendNotificationEmail(
          techEmails,
          `[CRITICAL DEFECT] ${tracking} routed directly to Technology`,
          `Defect "${updated.title ?? tracking}" (${tracking}) was escalated to Critical impact and routed directly to Technology review.`,
        ),
      ];
      if (hodEmail) {
        notifications.push(
          this.mailService.sendNotificationEmail(
            hodEmail,
            `[CRITICAL DEFECT] ${tracking} expedited to Technology`,
            `Defect "${updated.title ?? tracking}" (${tracking}) was escalated to Critical impact and expedited directly to Technology review.`,
          ),
        );
      }
      await Promise.allSettled(notifications);
    }

    return {
      message: this.i18n.t('messages.requestUpdated'),
      request: escalated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Delete Draft
  // ------------------------------------------------------------
  async deleteDraft(id: string, user: AuthenticatedUser) {
    const existing = await this.requestsRepository.findRawWithAttachments(id);
    if (!existing) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (existing.requesterId !== user.id) {
      throw new ForbiddenException(this.i18n.t('errors.requestEditForbidden'));
    }

    if (existing.status !== RequestStatus.DRAFT) {
      throw new BadRequestException(
        this.i18n.t('errors.requestDeleteOnlyDraft'),
      );
    }

    await this.requestsRepository.delete(id);

    // Best-effort cleanup of stored files on disk
    await Promise.allSettled(
      existing.attachments.map((att) => fs.unlink(att.storagePath)),
    );

    return { message: this.i18n.t('messages.requestDraftDeleted') };
  }

  // ------------------------------------------------------------
  // MARK: View My Requests
  // ------------------------------------------------------------
  async findMine(user: AuthenticatedUser, query: QueryRequestsDto) {
    const where = this.buildFilterWhere(query, { requesterId: user.id });
    return this.requestsRepository.findManyPaginated(
      where,
      query.page ?? 1,
      query.limit ?? 20,
    );
  }

  // ------------------------------------------------------------
  // MARK: List Requests (RBAC Scoped)
  // ------------------------------------------------------------
  async findAll(user: AuthenticatedUser, query: QueryRequestsDto) {
    const permissions = await this.getEffectivePermissions(user);

    let scopeWhere: Prisma.RequestWhereInput;
    if (permissions.includes(Permission.REQUESTS_READ_ALL)) {
      scopeWhere = {
        OR: [{ status: { not: RequestStatus.DRAFT } }, { requesterId: user.id }],
      };
    } else if (permissions.includes(Permission.REQUESTS_READ_DEPARTMENT)) {
      const assignedDepartmentIds =
        await this.access.resolveAccessibleDepartmentIds(user);
      scopeWhere = {
        OR: [
          {
            departmentId: { in: assignedDepartmentIds },
            status: { not: RequestStatus.DRAFT },
          },
          { requesterId: user.id },
        ],
      };
    } else {
      scopeWhere = { requesterId: user.id };
    }

    const where = this.buildFilterWhere(query, scopeWhere);
    return this.requestsRepository.findManyPaginated(
      where,
      query.page ?? 1,
      query.limit ?? 20,
    );
  }

  // ------------------------------------------------------------
  // MARK: View Department Requests
  // ------------------------------------------------------------
  async findDepartmentRequests(
    user: AuthenticatedUser,
    query: QueryRequestsDto,
  ) {
    const assignedDepartmentIds =
      await this.access.resolveAccessibleDepartmentIds(user);

    const scopeWhere: Prisma.RequestWhereInput = {
      departmentId: { in: assignedDepartmentIds },
      status: { not: RequestStatus.DRAFT },
    };

    const where = this.buildFilterWhere(query, scopeWhere);
    const result = await this.requestsRepository.findManyPaginated(
      where,
      query.page ?? 1,
      query.limit ?? 20,
    );

    return {
      ...result,
      items: result.items.map((item) => ({
        ...item,
        isPendingApproval: item.status === RequestStatus.PENDING_HOD_APPROVAL,
      })),
    };
  }

  // ------------------------------------------------------------
  // MARK: HOD Approve Request
  // ------------------------------------------------------------
  async hodApprove(id: string, user: AuthenticatedUser) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    await this.assertCanPerformHodDecision(request, user);

    if (request.status !== RequestStatus.PENDING_HOD_APPROVAL) {
      throw new BadRequestException(
        this.i18n.t('errors.requestNotPendingHodApproval'),
      );
    }

    const now = new Date();
    const updated = await this.applyTransition(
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

    await this.recordHistory(
      id,
      user.id,
      'HOD_APPROVE',
      RequestStatus.PENDING_HOD_APPROVAL,
      RequestStatus.PENDING_TECH_REVIEW,
    );

    // Notify requester and Technology reviewers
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

  // ------------------------------------------------------------
  // MARK: HOD Reject Request
  // ------------------------------------------------------------
  async hodReject(
    id: string,
    user: AuthenticatedUser,
    dto: HodRejectRequestDto,
  ) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    await this.assertCanPerformHodDecision(request, user);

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
    const updated = await this.applyTransition(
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
    const reasonText = comment ? `${reason.label} — ${comment}` : reason.label;
    await this.recordHistory(
      id,
      user.id,
      'HOD_REJECT',
      RequestStatus.PENDING_HOD_APPROVAL,
      RequestStatus.HOD_REJECTED,
      reasonText,
    );
    await this.mailService
      .sendNotificationEmail(
        request.requester.email,
        `Request ${tracking} rejected by HOD`,
        `Your request "${updated.title ?? tracking}" (${tracking}) was rejected by your department HOD. Reason: ${reasonText}`,
      )
      .catch(() => undefined);

    return {
      message: this.i18n.t('messages.requestHodRejected'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Technology Intake Queue
  // ------------------------------------------------------------
  async findIntakeQueue(query: QueryRequestsDto) {
    const scopeWhere: Prisma.RequestWhereInput = {
      status: RequestStatus.PENDING_TECH_REVIEW,
    };

    const where = this.buildFilterWhere(query, scopeWhere);
    const result = await this.requestsRepository.findManyPaginated(
      where,
      query.page ?? 1,
      query.limit ?? 20,
    );

    return {
      ...result,
      items: result.items.map((item) => ({
        ...item,
        isExpeditedCriticalDefect:
          item.type === RequestType.DEFECT &&
          item.businessImpact === 'CRITICAL' &&
          item.hodApprovedAt === null,
      })),
    };
  }

  // ------------------------------------------------------------
  // MARK: Review & Triage Request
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

    const updated = await this.applyTransition(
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

    await this.recordHistory(
      id,
      user.id,
      'PRODUCT_TRIAGE',
      RequestStatus.PENDING_TECH_REVIEW,
      RequestStatus.UNDER_ASSESSMENT,
      dto.triageNotes?.trim() ?? null,
    );

    return {
      message: this.i18n.t('messages.requestTriaged'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Decline Request During Triage
  // ------------------------------------------------------------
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

    const permissions = await this.getEffectivePermissions(user);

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

    const updated = await this.applyTransition(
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
        comment,
      },
    );

    const tracking = updated.trackingId ?? updated.id;
    const reasonText = comment ? `${reason.label} — ${comment}` : reason.label;
    await this.recordHistory(
      id,
      user.id,
      'DECLINE',
      request.status,
      nextStatus,
      reasonText,
    );
    await this.mailService
      .sendNotificationEmail(
        request.requester.email,
        `Request ${tracking} declined`,
        `Your request "${updated.title ?? tracking}" (${tracking}) was declined during triage. Reason: ${reasonText}`,
      )
      .catch(() => undefined);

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

    const updated = await this.applyTransition(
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
      },
    );

    await this.recordHistory(
      id,
      user.id,
      'TECH_ASSESS',
      request.status,
      RequestStatus.ASSESSED,
      dto.technicalImpact.trim(),
    );

    return {
      message: this.i18n.t('messages.requestAssessed'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Prioritization & Defer/Decline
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

    const permissions = await this.getEffectivePermissions(user);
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

      const updated = await this.applyTransition(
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
          comment,
        },
      );

      await this.recordHistory(
        id,
        user.id,
        'PRIORITIZE_APPROVE',
        request.status,
        RequestStatus.APPROVED_FOR_PLANNING,
        comment ?? `Priority: ${dto.priority}`,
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
      const updated = await this.applyTransition(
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
          comment: deferralReason,
        },
      );

      const reasonText = comment
        ? `${deferralReason} — ${comment}`
        : deferralReason;
      await this.recordHistory(
        id,
        user.id,
        'DEFER',
        request.status,
        RequestStatus.DEFERRED,
        reasonText,
      );
      await this.mailService
        .sendNotificationEmail(
          request.requester.email,
          `Request ${tracking} deferred`,
          `Your request "${updated.title ?? tracking}" (${tracking}) has been deferred. Reason: ${reasonText}`,
        )
        .catch(() => undefined);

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

    const updated = await this.applyTransition(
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
        comment,
      },
    );

    const reasonText = comment ? `${reason.label} — ${comment}` : reason.label;
    await this.recordHistory(
      id,
      user.id,
      'DECLINE',
      request.status,
      nextStatus,
      reasonText,
    );
    await this.mailService
      .sendNotificationEmail(
        request.requester.email,
        `Request ${tracking} declined`,
        `Your request "${updated.title ?? tracking}" (${tracking}) has been declined. Reason: ${reasonText}`,
      )
      .catch(() => undefined);

    return {
      message: this.i18n.t('messages.requestDeclined'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Requirements Readiness & Planning
  // ------------------------------------------------------------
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

    const updated = await this.applyTransition(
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

    await this.recordHistory(
      id,
      user.id,
      'FINALIZE_REQUIREMENTS',
      RequestStatus.APPROVED_FOR_PLANNING,
      RequestStatus.PLANNED,
    );

    return {
      message: this.i18n.t('messages.requestPlanned'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Development Plan & QA Queue
  // ------------------------------------------------------------
  async findDevelopmentPlan(query: QueryRequestsDto) {
    const allowedStatuses: RequestStatus[] = [
      RequestStatus.APPROVED_FOR_PLANNING,
      RequestStatus.PLANNED,
      RequestStatus.IN_PROGRESS,
    ];
    const statusFilter =
      query.status && allowedStatuses.includes(query.status)
        ? query.status
        : { in: allowedStatuses };

    const where = this.buildFilterWhere(query, {});
    where.status = statusFilter;

    return this.requestsRepository.findManyPaginated(
      where,
      query.page ?? 1,
      query.limit ?? 20,
    );
  }

  async findQaQueue(query: QueryRequestsDto) {
    const where = this.buildFilterWhere(query, {});
    where.status = RequestStatus.IN_QA;

    const result = await this.requestsRepository.findQaQueuePaginated(
      where,
      query.page ?? 1,
      query.limit ?? 20,
    );

    return {
      ...result,
      items: result.items.map((item) => ({
        ...item,
        attachments: item.attachments.map((att) => ({
          ...att,
          downloadUrl: `/requests/${item.id}/attachments/${att.id}`,
        })),
      })),
    };
  }

  // ------------------------------------------------------------
  // MARK: Schedule Request for Development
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

    // Scheduling keeps the current status; it is still recorded as a decision in the history.
    const updated = await this.applyTransition(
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
        assignedDeveloperId: dto.assignedDeveloperId ?? request.assignedDeveloperId,
        currentOwnerId: dto.assignedDeveloperId ?? request.currentOwnerId,
        scheduledById: user.id,
        scheduledAt: new Date(),
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.SCHEDULE_DEVELOPMENT,
        fromStatus: request.status,
      },
    );

    await this.recordHistory(
      id,
      user.id,
      'SCHEDULE_DEVELOPMENT',
      request.status,
      updated.status,
      dto.developmentPlanType === DevelopmentPlanType.SPRINT
        ? `Scheduled in ${dto.sprintName!.trim()}`
        : 'Scheduled in Backlog',
    );

    return {
      message: this.i18n.t('messages.requestScheduledForDevelopment'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Start Development
  // ------------------------------------------------------------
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

    await this.assertAssignedDeveloperOrManager(request.assignedDeveloperId, user);

    const updated = await this.applyTransition(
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

    await this.recordHistory(
      id,
      user.id,
      'START_DEVELOPMENT',
      RequestStatus.PLANNED,
      RequestStatus.IN_PROGRESS,
    );

    return {
      message: this.i18n.t('messages.developmentStarted'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Complete Development & Handover to QA
  // ------------------------------------------------------------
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

    await this.assertAssignedDeveloperOrManager(request.assignedDeveloperId, user);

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

    const updated = await this.applyTransition(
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

    await this.recordHistory(
      id,
      user.id,
      'COMPLETE_DEVELOPMENT',
      RequestStatus.IN_PROGRESS,
      RequestStatus.IN_QA,
      dto.implementationNotes?.trim() ?? null,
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

  private async assertAssignedDeveloperOrManager(
    assignedDeveloperId: string | null,
    user: AuthenticatedUser,
  ) {
    if (!assignedDeveloperId || assignedDeveloperId === user.id) {
      return;
    }

    const permissions = await this.getEffectivePermissions(user);
    if (!permissions.includes(Permission.REQUESTS_ASSESS_TECHNICAL)) {
      throw new ForbiddenException(this.i18n.t('errors.notAssignedDeveloper'));
    }
  }

  // ------------------------------------------------------------
  // MARK: Pass QA Verification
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
    await this.notifyWorkflowTransition(updated, user.id);

    await this.recordHistory(
      id,
      user.id,
      'QA_PASS',
      RequestStatus.IN_QA,
      RequestStatus.PENDING_UAT,
      dto.notes?.trim() ?? null,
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

  // ------------------------------------------------------------
  // MARK: Fail QA Verification
  // ------------------------------------------------------------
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
    await this.notifyWorkflowTransition(updated, user.id);

    await this.recordHistory(
      id,
      user.id,
      'QA_FAIL',
      RequestStatus.IN_QA,
      RequestStatus.IN_PROGRESS,
      dto.failureDetails.trim(),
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
  // MARK: View Pending UAT Requests
  // ------------------------------------------------------------
  async findUatQueue(user: AuthenticatedUser, query: QueryRequestsDto) {
    const permissions = await this.getEffectivePermissions(user);
    const where = this.buildFilterWhere(query, {});
    where.status = RequestStatus.PENDING_UAT;

    if (!permissions.includes(Permission.REQUESTS_READ_ALL)) {
      if (
        permissions.includes(Permission.REQUESTS_UAT) ||
        permissions.includes(Permission.REQUESTS_APPROVE_BUSINESS)
      ) {
        const departmentIds = await this.access.resolveAccessibleDepartmentIds(user);
        where.OR = [
          { requesterId: user.id },
          { departmentId: { in: departmentIds } },
        ];
      } else {
        where.requesterId = user.id;
      }
    }

    return this.requestsRepository.findUatQueuePaginated(
      where,
      query.page ?? 1,
      query.limit ?? 20,
    );
  }

  // ------------------------------------------------------------
  // MARK: Approve UAT
  // ------------------------------------------------------------
  async approveUat(id: string, user: AuthenticatedUser, dto: UatApproveDto) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.PENDING_UAT) {
      throw new BadRequestException(this.i18n.t('errors.requestNotPendingUat'));
    }

    await this.assertCanPerformUat(request, user);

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
    await this.notifyWorkflowTransition(updated, user.id);

    await this.recordHistory(
      id,
      user.id,
      'UAT_APPROVE',
      RequestStatus.PENDING_UAT,
      RequestStatus.READY_FOR_RELEASE,
      dto.feedback?.trim() ?? null,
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

  // ------------------------------------------------------------
  // MARK: Reject UAT
  // ------------------------------------------------------------
  async rejectUat(id: string, user: AuthenticatedUser, dto: UatRejectDto) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    if (request.status !== RequestStatus.PENDING_UAT) {
      throw new BadRequestException(this.i18n.t('errors.requestNotPendingUat'));
    }

    await this.assertCanPerformUat(request, user);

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
    await this.notifyWorkflowTransition(updated, user.id);

    await this.recordHistory(
      id,
      user.id,
      'UAT_REJECT',
      RequestStatus.PENDING_UAT,
      RequestStatus.IN_PROGRESS,
      dto.feedback.trim(),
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

  private async assertCanPerformUat(
    request: {
      requesterId: string;
      departmentId: string;
      approvingHodId: string | null;
    },
    user: AuthenticatedUser,
  ) {
    if (request.requesterId === user.id) {
      return;
    }

    const permissions = await this.getEffectivePermissions(user);
    if (
      permissions.includes(Permission.REQUESTS_TRIAGE_PRODUCT) ||
      (permissions.includes(Permission.REQUESTS_UAT) &&
        permissions.includes(Permission.REQUESTS_READ_ALL))
    ) {
      return;
    }

    const departmentIds = await this.access.resolveAccessibleDepartmentIds(user);
    const isDepartmentMember =
      departmentIds.includes(request.departmentId) ||
      user.departmentId === request.departmentId ||
      request.approvingHodId === user.id;

    if (
      isDepartmentMember &&
      (permissions.includes(Permission.REQUESTS_UAT) ||
        permissions.includes(Permission.REQUESTS_APPROVE_BUSINESS))
    ) {
      return;
    }

    throw new ForbiddenException(this.i18n.t('errors.uatActionForbidden'));
  }

  // ------------------------------------------------------------
  // MARK: Production Release Approval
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
    const updated = await this.applyTransition(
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

    await this.recordHistory(
      id,
      user.id,
      'APPROVE_RELEASE',
      RequestStatus.READY_FOR_RELEASE,
      RequestStatus.READY_FOR_RELEASE,
      dto.notes?.trim() ?? null,
    );

    return {
      message: this.i18n.t('messages.releaseApproved'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Record Production Release
  // ------------------------------------------------------------
  async recordRelease(
    id: string,
    user: AuthenticatedUser,
    dto: RecordReleaseDto,
  ) {
    const permissions = await this.getEffectivePermissions(user);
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

    const updated = await this.applyTransition(
      id,
      {
        status: RequestStatus.RELEASED,
        releaseVersion: dto.releaseVersion.trim(),
        releaseNotes: dto.releaseNotes?.trim() ?? null,
        releasedAt: deploymentDate,
        releasedById: user.id,
        currentOwnerId: request.requesterId,
      },
      {
        actorId: user.id,
        action: RequestHistoryAction.RECORD_RELEASE,
        fromStatus: request.status,
        comment: dto.releaseNotes?.trim() ?? null,
      },
    );

    await this.recordHistory(
      id,
      user.id,
      'RECORD_RELEASE',
      RequestStatus.READY_FOR_RELEASE,
      RequestStatus.RELEASED,
      dto.releaseNotes?.trim()
        ? `${dto.releaseVersion.trim()} — ${dto.releaseNotes.trim()}`
        : dto.releaseVersion.trim(),
    );

    const tracking = updated.trackingId ?? updated.id;
    await this.mailService.sendNotificationEmail(
      request.requester.email,
      `Request ${tracking} released to production (${dto.releaseVersion.trim()})`,
      `Your request "${updated.title ?? tracking}" (${tracking}) has been released to production in version ${dto.releaseVersion.trim()} on ${deploymentDate.toISOString()}.`,
    );

    return {
      message: this.i18n.t('messages.requestReleased'),
      request: updated,
    };
  }

  // ------------------------------------------------------------
  // MARK: Verify and Close Request
  // ------------------------------------------------------------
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
      const permissions = await this.getEffectivePermissions(user);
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

    const updated = await this.applyTransition(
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

  // ------------------------------------------------------------
  // MARK: Dashboards & Request History
  // ------------------------------------------------------------
  async getRequesterDashboard(user: AuthenticatedUser) {
    return this.requestsRepository.getDashboardStats({
      requesterId: user.id,
    });
  }

  async getDepartmentDashboard(user: AuthenticatedUser) {
    const departmentIds = await this.access.resolveAccessibleDepartmentIds(user);
    const scopeWhere: Prisma.RequestWhereInput = {
      departmentId: { in: departmentIds },
    };

    const [stats, pendingApprovals] = await Promise.all([
      this.requestsRepository.getDashboardStats(scopeWhere),
      this.requestsRepository.findManyPaginated(
        {
          ...scopeWhere,
          status: RequestStatus.PENDING_HOD_APPROVAL,
        },
        1,
        10,
      ),
    ]);

    return {
      ...stats,
      pendingApprovalsCount: pendingApprovals.meta.total,
      pendingApprovals: pendingApprovals.items,
    };
  }

  async getPipelineDashboard() {
    const [stats, breakdown] = await Promise.all([
      this.requestsRepository.getDashboardStats({}),
      this.requestsRepository.getPipelineBreakdown(),
    ]);

    return {
      ...stats,
      ...breakdown,
    };
  }

  async getRequestHistory(id: string, user: AuthenticatedUser) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    const permissions = await this.getEffectivePermissions(user);
    const assignedDepartmentIds =
      await this.access.resolveAccessibleDepartmentIds(user);
    this.access.assertCanView(request, user, permissions, assignedDepartmentIds);

    const history = await this.requestsRepository.findHistoryByRequestId(id);
    return {
      requestId: request.id,
      trackingId: request.trackingId,
      currentStatus: request.status,
      history,
    };
  }

  /**
   * Every workflow status change goes through here: the status update and its
   * `request_history` row commit together, then the people involved are notified.
   */
  private async applyTransition(
    id: string,
    data: Prisma.RequestUncheckedUpdateInput & { status: RequestStatus },
    history: RequestHistoryInput,
  ) {
    await this.requestsRepository
      .addHistory?.({
        requestId,
        actorId,
        action,
        fromStatus,
        toStatus,
        comment: comment ?? null,
      })
      .catch(() => undefined);

    if (this.notificationsService) {
      const req = await this.requestsRepository
        .findById(requestId)
        .catch(() => null);
      if (req) {
        const recipients = new Set<string>();
        if (req.requesterId && req.requesterId !== actorId) {
          recipients.add(req.requesterId);
        }
        if (req.currentOwnerId && req.currentOwnerId !== actorId) {
          recipients.add(req.currentOwnerId);
        }
        if (
          req.approvingHodId &&
          req.approvingHodId !== actorId &&
          (toStatus === RequestStatus.PENDING_HOD_APPROVAL ||
            (toStatus === RequestStatus.PENDING_TECH_REVIEW &&
              req.type === RequestType.DEFECT &&
              req.businessImpact === 'CRITICAL'))
        ) {
          recipients.add(req.approvingHodId);
        }

        if (
          toStatus === RequestStatus.PENDING_TECH_REVIEW &&
          typeof this.requestsRepository.findUserIdsByRoles === 'function'
        ) {
          const techIds = await this.requestsRepository
            .findUserIdsByRoles([
              Role.PRODUCT_OWNER,
              Role.TECH_HOD,
              Role.ENGINEERING_MANAGER,
            ])
            .catch(() => []);
          for (const uid of techIds) {
            if (uid !== actorId) recipients.add(uid);
          }
        } else if (
          toStatus === RequestStatus.IN_QA &&
          typeof this.requestsRepository.findUserIdsByRoles === 'function'
        ) {
          const qaIds = await this.requestsRepository
            .findUserIdsByRoles([Role.QA_ENGINEER])
            .catch(() => []);
          for (const uid of qaIds) {
            if (uid !== actorId) recipients.add(uid);
          }
        } else if (
          toStatus === RequestStatus.READY_FOR_RELEASE &&
          typeof this.requestsRepository.findUserIdsByRoles === 'function'
        ) {
          const releaseIds = await this.requestsRepository
            .findUserIdsByRoles([Role.TECH_HOD, Role.ENGINEERING_MANAGER])
            .catch(() => []);
          for (const uid of releaseIds) {
            if (uid !== actorId) recipients.add(uid);
          }
        }

        const label = req.trackingId ?? req.title ?? 'Request';
        await this.notificationsService
          .createMany(
            [...recipients].map((userId) => ({
              userId,
              requestId,
              title: `${label} updated`,
              message: `Status changed to ${toStatus.replace(/_/g, ' ')} (${action.replace(/_/g, ' ')}).`,
              type: 'WORKFLOW',
            })),
          )
          .catch(() => undefined);
      }
    }
  }

  private async notifyWorkflowTransition(
    request: {
      id: string;
      requesterId: string;
      currentOwnerId: string | null;
      approvingHodId: string | null;
      trackingId: string | null;
      title: string | null;
      status: RequestStatus;
    },
    actorId: string,
  ): Promise<void> {
    const recipients = new Set<string>([request.requesterId]);
    if (request.currentOwnerId) recipients.add(request.currentOwnerId);
    if (request.status === RequestStatus.PENDING_HOD_APPROVAL && request.approvingHodId) {
      recipients.add(request.approvingHodId);
    }
    recipients.delete(actorId);
    if (recipients.size === 0) return;

    const permissions = await this.getEffectivePermissions(user);
    const assignedDepartmentIds = await this.resolveAccessibleDepartmentIds(user);
    this.assertCanView(request, user, permissions, assignedDepartmentIds);

    return this.requestsRepository.findCommentsByRequestId(id);
  }

  async addComment(id: string, user: AuthenticatedUser, dto: CreateCommentDto) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    const permissions = await this.getEffectivePermissions(user);
    const assignedDepartmentIds = await this.resolveAccessibleDepartmentIds(user);
    this.assertCanView(request, user, permissions, assignedDepartmentIds);

    const created = await this.requestsRepository.createComment({
      requestId: id,
      authorId: user.id,
      body: dto.body.trim(),
    });

    if (this.notificationsService) {
      const recipients = new Set<string>();
      if (request.requesterId !== user.id) recipients.add(request.requesterId);
      if (request.currentOwnerId && request.currentOwnerId !== user.id) recipients.add(request.currentOwnerId);
      const label = request.trackingId ?? request.title ?? 'Request';
      await this.notificationsService
        .createMany(
          [...recipients].map((userId) => ({
            userId,
            requestId: id,
            title: `New comment on ${label}`,
            message: dto.body.trim().slice(0, 140),
            type: 'COMMENT',
          })),
        )
        .catch(() => undefined);
    }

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

  private async notifyAfterSubmission(
    submitted: {
      id: string;
      trackingId: string | null;
      title: string | null;
      status: RequestStatus;
    },
    requesterEmail: string,
    hodEmail: string | null,
  ) {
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

  // ------------------------------------------------------------
  // MARK: View Request Details
  // ------------------------------------------------------------
  async findOne(id: string, user: AuthenticatedUser) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    const permissions = await this.getEffectivePermissions(user);
    const assignedDepartmentIds =
      await this.access.resolveAccessibleDepartmentIds(user);
    this.access.assertCanView(request, user, permissions, assignedDepartmentIds);

    const availableActions = computeAvailableActions(
      request,
      user,
      permissions,
      assignedDepartmentIds,
    );

    return {
      ...request,
      releaseInfo:
        request.releaseVersion || request.releaseNotes || request.releasedAt
          ? {
              version: request.releaseVersion,
              notes: request.releaseNotes,
              releasedAt: request.releasedAt,
            }
          : null,
      attachments: request.attachments.map((att) => ({
        ...att,
        downloadUrl: `/requests/${request.id}/attachments/${att.id}`,
      })),
      availableActions,
    };
  }

  // ------------------------------------------------------------
  // MARK: Upload Attachment
  // ------------------------------------------------------------
  async uploadAttachment(
    requestId: string,
    user: AuthenticatedUser,
    file: UploadedRequestFile | undefined,
  ) {
    const existing =
      await this.requestsRepository.findRawWithAttachments(requestId);
    if (!existing) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    this.assertCanEdit(existing, user);

    const ext = validateAttachmentUpload(
      existing.type,
      file,
      existing.attachments.length,
      this.i18n,
    );

    const storedName = `${randomUUID()}${ext}`;
    const requestDir = path.join(UPLOADS_ROOT, requestId);
    const storagePath = path.join(requestDir, storedName);

    await fs.mkdir(requestDir, { recursive: true });
    await fs.writeFile(storagePath, file!.buffer);

    const attachment = await this.requestsRepository.addAttachment({
      requestId,
      uploadedById: user.id,
      originalName: file!.originalname,
      storedName,
      mimeType: file!.mimetype,
      size: file!.size,
      storagePath,
    });

    return {
      message: this.i18n.t('messages.attachmentUploaded'),
      attachment: {
        ...attachment,
        downloadUrl: `/requests/${requestId}/attachments/${attachment.id}`,
      },
    };
  }

  // ------------------------------------------------------------
  // MARK: Download Attachment
  // ------------------------------------------------------------
  async getAttachmentForDownload(
    requestId: string,
    attachmentId: string,
    user: AuthenticatedUser,
  ) {
    const request = await this.requestsRepository.findById(requestId);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    const permissions = await this.getEffectivePermissions(user);
    const assignedDepartmentIds =
      await this.resolveAccessibleDepartmentIds(user);
    this.assertCanView(request, user, permissions, assignedDepartmentIds);

    const attachment = await this.requestsRepository.findAttachmentById(
      requestId,
      attachmentId,
    );
    if (!attachment) {
      throw new NotFoundException(this.i18n.t('errors.attachmentNotFound'));
    }

    return attachment;
  }

  // ------------------------------------------------------------
  // MARK: Delete Attachment
  // ------------------------------------------------------------
  async deleteAttachment(
    requestId: string,
    attachmentId: string,
    user: AuthenticatedUser,
  ) {
    const existing =
      await this.requestsRepository.findRawWithAttachments(requestId);
    if (!existing) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    this.assertCanEdit(existing, user);

    const attachment = await this.requestsRepository.findAttachmentById(
      requestId,
      attachmentId,
    );
    if (!attachment) {
      throw new NotFoundException(this.i18n.t('errors.attachmentNotFound'));
    }

    if (
      existing.status !== RequestStatus.DRAFT &&
      existing.type === RequestType.DEFECT &&
      existing.attachments.length <= 1
    ) {
      throw new BadRequestException(
        this.i18n.t('errors.defectEvidenceRequired'),
      );
    }

    await this.requestsRepository.deleteAttachment(attachment.id);
    await fs.unlink(attachment.storagePath).catch(() => undefined);

    return { message: this.i18n.t('messages.attachmentDeleted') };
  }

  // ------------------------------------------------------------
  // MARK: Helpers (Authorization & Query Building)
  // ------------------------------------------------------------
  private assertCanEdit(
    request: {
      requesterId: string;
      status: RequestStatus;
      hodApprovedAt: Date | null;
    },
    user: AuthenticatedUser,
  ): void {
    if (request.requesterId !== user.id) {
      throw new ForbiddenException(this.i18n.t('errors.requestEditForbidden'));
    }

    if (!EDITABLE_STATUSES.has(request.status) || request.hodApprovedAt) {
      throw new ForbiddenException(
        this.i18n.t('errors.requestEditNotAllowedAfterApproval'),
      );
    }
  }

  private async resolveAccessibleDepartmentIds(
    user: AuthenticatedUser,
  ): Promise<string[]> {
    const headedIds =
      await this.requestsRepository.findHodAssignedDepartmentIds(user.id);
    if (headedIds.length > 0) return headedIds;
    return [user.departmentId];
  }

  private async getEffectivePermissions(
    user: AuthenticatedUser,
  ): Promise<Permission[]> {
    if (typeof this.permissionsService.getPermissionsForUser === 'function') {
      return this.permissionsService.getPermissionsForUser(user.id, user.role);
    }
    return this.permissionsService.getPermissionsForRole(user.role);
  }

  private async assertCanPerformHodDecision(
    request: {
      departmentId: string;
      approvingHodId: string | null;
      department: { hodId: string | null };
    },
    user: AuthenticatedUser,
  ): Promise<void> {
    const permissions = await this.getEffectivePermissions(user);
    if (permissions.includes(Permission.REQUESTS_READ_ALL)) return;

    const headedIds =
      await this.requestsRepository.findHodAssignedDepartmentIds(user.id);
    const isAuthorizedHod =
      request.approvingHodId === user.id ||
      request.department.hodId === user.id ||
      headedIds.includes(request.departmentId);

    if (!isAuthorizedHod) {
      throw new ForbiddenException(this.i18n.t('errors.hodActionForbidden'));
    }
  }

  private buildFilterWhere(
    query: QueryRequestsDto,
    scopeWhere: Prisma.RequestWhereInput,
  ): Prisma.RequestWhereInput {
    const andConditions: Prisma.RequestWhereInput[] = [scopeWhere];

    if (query.status) andConditions.push({ status: query.status });
    if (query.type) andConditions.push({ type: query.type });
    if (query.gearModuleId) {
      andConditions.push({ gearModuleId: query.gearModuleId });
    }
    if (query.search?.trim()) {
      const term = query.search.trim();
      andConditions.push({
        OR: [
          { title: { contains: term, mode: 'insensitive' } },
          { trackingId: { contains: term, mode: 'insensitive' } },
        ],
      });
    }

    return { AND: andConditions };
  }
}
