import fs from 'node:fs/promises';
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  BusinessImpact,
  Prisma,
  RequestStatus,
  RequestType,
} from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { MailService } from '../mail/mail.service.js';
import { CreateRequestDto } from './dto/create-request.dto.js';
import { UpdateRequestDto } from './dto/update-request.dto.js';
import { RequestAccessService } from './request-access.service.js';
import { RequestNotificationsService } from './request-notifications.service.js';
import { RequestHistoryAction } from './requests.constants.js';
import { RequestsRepository } from './requests.repository.js';
import {
  resolveInitialSubmissionRoute,
  validateRequestForSubmission,
} from './requests.validator.js';

/** Core request lifecycle: creating, submitting, editing, and deleting drafts. */
@Injectable()
export class RequestsService {
  constructor(
    private readonly requestsRepository: RequestsRepository,
    private readonly mailService: MailService,
    private readonly access: RequestAccessService,
    private readonly notifications: RequestNotificationsService,
    private readonly i18n: I18nService,
  ) {}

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

    await this.notifications.notifyWorkflowTransition(
      submitted,
      user.id,
      RequestHistoryAction.SUBMIT,
    );
    await this.notifications.notifyAfterSubmission(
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
      {
        actorId: user.id,
        action: RequestHistoryAction.SUBMIT,
        fromStatus: RequestStatus.DRAFT,
      },
      effectiveHodId,
    );

    await this.notifications.notifyWorkflowTransition(
      submitted,
      user.id,
      RequestHistoryAction.SUBMIT,
    );

    const requesterEmail = existing.requester?.email ?? user.email;
    const hodEmail =
      submitted.approvingHod?.email ?? existing.department?.hod?.email ?? null;
    await this.notifications.notifyAfterSubmission(
      submitted,
      requesterEmail,
      hodEmail,
    );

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

    const trimField = (value: string | null | undefined, fallback: string | null) =>
      value !== undefined ? (value?.trim() ?? null) : fallback;

    const merged = {
      type: existing.type,
      gearModuleId:
        dto.gearModuleId !== undefined ? dto.gearModuleId : existing.gearModuleId,
      gearModuleOther: trimField(dto.gearModuleOther, existing.gearModuleOther),
      title: trimField(dto.title, existing.title),
      businessImpact:
        dto.businessImpact !== undefined
          ? dto.businessImpact
          : existing.businessImpact,
      affectedScreen: trimField(dto.affectedScreen, existing.affectedScreen),
      stepsToReproduce: trimField(
        dto.stepsToReproduce,
        existing.stepsToReproduce,
      ),
      actualResult: trimField(dto.actualResult, existing.actualResult),
      expectedResult: trimField(dto.expectedResult, existing.expectedResult),
      issueFrequency: trimField(dto.issueFrequency, existing.issueFrequency),
      whoIsAffected: trimField(dto.whoIsAffected, existing.whoIsAffected),
      deviceBrowser: trimField(dto.deviceBrowser, existing.deviceBrowser),
      workaroundAvailable:
        dto.workaroundAvailable !== undefined
          ? dto.workaroundAvailable
          : existing.workaroundAvailable,
      workaroundDescription: trimField(
        dto.workaroundDescription,
        existing.workaroundDescription,
      ),
      currentProcessPainPoint: trimField(
        dto.currentProcessPainPoint,
        existing.currentProcessPainPoint,
      ),
      requestedFunctionality: trimField(
        dto.requestedFunctionality,
        existing.requestedFunctionality,
      ),
      expectedBusinessOutcome: trimField(
        dto.expectedBusinessOutcome,
        existing.expectedBusinessOutcome,
      ),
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

    const updateData = buildUpdateData(dto);

    // If a submitted normal defect is escalated to CRITICAL before HOD approval,
    // route it directly to Pending Tech Review per US-016.
    const escalatedToCritical =
      existing.status === RequestStatus.PENDING_HOD_APPROVAL &&
      existing.type === RequestType.DEFECT &&
      merged.businessImpact === BusinessImpact.CRITICAL;

    if (!escalatedToCritical) {
      const updated = await this.requestsRepository.update(id, updateData);
      return {
        message: this.i18n.t('messages.requestUpdated'),
        request: updated,
      };
    }

    const escalated = await this.notifications.applyTransition(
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

    const techEmails = await this.requestsRepository.findTechReviewerEmails();
    const tracking = escalated.trackingId ?? escalated.id;
    const hodEmail =
      escalated.approvingHod?.email ?? existing.department?.hod?.email ?? null;

    const emailNotifications: Promise<unknown>[] = [
      this.mailService.sendNotificationEmail(
        techEmails,
        `[CRITICAL DEFECT] ${tracking} routed directly to Technology`,
        `Defect "${escalated.title ?? tracking}" (${tracking}) was escalated to Critical impact and routed directly to Technology review.`,
      ),
    ];
    if (hodEmail) {
      emailNotifications.push(
        this.mailService.sendNotificationEmail(
          hodEmail,
          `[CRITICAL DEFECT] ${tracking} expedited to Technology`,
          `Defect "${escalated.title ?? tracking}" (${tracking}) was escalated to Critical impact and expedited directly to Technology review.`,
        ),
      );
    }
    await Promise.allSettled(emailNotifications);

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
}

// ------------------------------------------------------------
// MARK: Update Payload Mapper
// ------------------------------------------------------------
function buildUpdateData(
  dto: UpdateRequestDto,
): Prisma.RequestUncheckedUpdateInput {
  return {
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
}
