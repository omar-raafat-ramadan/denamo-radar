import path from 'node:path';
import { BadRequestException } from '@nestjs/common';
import {
  AffectedDepartmentOption,
  BusinessImpact,
  RequestStatus,
  RequestType,
} from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import {
  DEFECT_ALLOWED_EXTENSIONS,
  DEFECT_ALLOWED_MIME_TYPES,
  EDITABLE_STATUSES,
  FEATURE_ALLOWED_EXTENSIONS,
  FEATURE_ALLOWED_MIME_TYPES,
  MAX_ATTACHMENT_SIZE_BYTES,
  MAX_DEFECT_ATTACHMENTS,
  RequestAction,
  UploadedRequestFile,
} from './requests.constants.js';

export interface ValidatableRequest {
  type: RequestType;
  gearModuleId: string | null;
  gearModuleOther: string | null;
  title: string | null;
  businessImpact: BusinessImpact | null;
  affectedScreen: string | null;
  stepsToReproduce: string | null;
  actualResult: string | null;
  expectedResult: string | null;
  issueFrequency: string | null;
  whoIsAffected: string | null;
  deviceBrowser: string | null;
  workaroundAvailable: boolean | null;
  workaroundDescription: string | null;
  currentProcessPainPoint: string | null;
  requestedFunctionality: string | null;
  expectedBusinessOutcome: string | null;
  affectedDepartments: AffectedDepartmentOption[];
}

export interface GearModuleMeta {
  id: string;
  isOther: boolean;
  isActive: boolean;
}

// ------------------------------------------------------------
// MARK: Submission Validation
// ------------------------------------------------------------
export function validateRequestForSubmission(
  request: ValidatableRequest,
  gearModule: GearModuleMeta | null,
  attachmentCount: number,
  i18n: I18nService,
): void {
  const missingFields: string[] = [];

  // Common required fields
  const trimmedTitle = request.title?.trim() ?? '';
  if (!request.gearModuleId) missingFields.push('gearModuleId');
  if (!trimmedTitle) missingFields.push('title');
  if (!request.businessImpact) missingFields.push('businessImpact');

  if (trimmedTitle && (trimmedTitle.length < 8 || trimmedTitle.length > 120)) {
    throw new BadRequestException(i18n.t('errors.titleLengthInvalid'));
  }

  if (request.gearModuleId) {
    if (!gearModule || !gearModule.isActive) {
      throw new BadRequestException(i18n.t('errors.gearModuleInactive'));
    }
    if (gearModule.isOther && !request.gearModuleOther?.trim()) {
      throw new BadRequestException(i18n.t('errors.gearModuleOtherRequired'));
    }
  }

  if (request.type === RequestType.DEFECT) {
    if (!request.affectedScreen?.trim()) missingFields.push('affectedScreen');
    if (!request.stepsToReproduce?.trim()) missingFields.push('stepsToReproduce');
    if (!request.actualResult?.trim()) missingFields.push('actualResult');
    if (!request.expectedResult?.trim()) missingFields.push('expectedResult');
    if (!request.issueFrequency?.trim()) missingFields.push('issueFrequency');
    if (!request.whoIsAffected?.trim()) missingFields.push('whoIsAffected');
    if (!request.deviceBrowser?.trim()) missingFields.push('deviceBrowser');

    if (
      request.workaroundAvailable === true &&
      !request.workaroundDescription?.trim()
    ) {
      throw new BadRequestException(
        i18n.t('errors.workaroundDescriptionRequired'),
      );
    }

    if (missingFields.length > 0) {
      throw new BadRequestException({
        message: i18n.t('errors.missingRequiredRequestFields'),
        missingFields,
      });
    }

    if (attachmentCount < 1) {
      throw new BadRequestException(i18n.t('errors.defectEvidenceRequired'));
    }

    if (attachmentCount > MAX_DEFECT_ATTACHMENTS) {
      throw new BadRequestException(
        i18n.t('errors.defectAttachmentLimitExceeded'),
      );
    }
  } else {
    if (!request.currentProcessPainPoint?.trim()) {
      missingFields.push('currentProcessPainPoint');
    }
    if (!request.requestedFunctionality?.trim()) {
      missingFields.push('requestedFunctionality');
    }
    if (!request.expectedBusinessOutcome?.trim()) {
      missingFields.push('expectedBusinessOutcome');
    }

    if (missingFields.length > 0) {
      throw new BadRequestException({
        message: i18n.t('errors.missingRequiredRequestFields'),
        missingFields,
      });
    }

    if (!request.affectedDepartments || request.affectedDepartments.length === 0) {
      throw new BadRequestException(
        i18n.t('errors.affectedDepartmentsRequired'),
      );
    }
  }
}

// ------------------------------------------------------------
// MARK: Routing Logic
// ------------------------------------------------------------
export function resolveInitialSubmissionRoute(
  type: RequestType,
  businessImpact: BusinessImpact,
  approvingHodId: string | null,
): { status: RequestStatus; currentOwnerId: string | null } {
  if (type === RequestType.DEFECT && businessImpact === BusinessImpact.CRITICAL) {
    return {
      status: RequestStatus.PENDING_TECH_REVIEW,
      currentOwnerId: null,
    };
  }

  return {
    status: RequestStatus.PENDING_HOD_APPROVAL,
    currentOwnerId: approvingHodId,
  };
}

// ------------------------------------------------------------
// MARK: Attachment Validation
// ------------------------------------------------------------
export function validateAttachmentUpload(
  requestType: RequestType,
  file: UploadedRequestFile | undefined,
  currentAttachmentCount: number,
  i18n: I18nService,
): string {
  if (!file) {
    throw new BadRequestException(i18n.t('errors.attachmentFileRequired'));
  }

  if (file.size > MAX_ATTACHMENT_SIZE_BYTES) {
    throw new BadRequestException(i18n.t('errors.attachmentTooLarge'));
  }

  if (
    requestType === RequestType.DEFECT &&
    currentAttachmentCount >= MAX_DEFECT_ATTACHMENTS
  ) {
    throw new BadRequestException(
      i18n.t('errors.defectAttachmentLimitExceeded'),
    );
  }

  const ext = path.extname(file.originalname).toLowerCase();
  const allowedExts =
    requestType === RequestType.DEFECT
      ? DEFECT_ALLOWED_EXTENSIONS
      : FEATURE_ALLOWED_EXTENSIONS;
  const allowedMimes =
    requestType === RequestType.DEFECT
      ? DEFECT_ALLOWED_MIME_TYPES
      : FEATURE_ALLOWED_MIME_TYPES;

  if (!allowedExts.has(ext) || !allowedMimes.has(file.mimetype.toLowerCase())) {
    throw new BadRequestException(i18n.t('errors.attachmentUnsupportedFormat'));
  }

  return ext;
}

// ------------------------------------------------------------
// MARK: Available Actions Calculation
// ------------------------------------------------------------
export function computeAvailableActions(
  request: {
    type: RequestType;
    requesterId: string;
    departmentId: string;
    approvingHodId: string | null;
    status: RequestStatus;
    hodApprovedAt: Date | null;
    releaseApprovedAt?: Date | null;
  },
  user: AuthenticatedUser,
  permissions: Permission[],
  assignedDepartmentIds: string[] = [],
): RequestAction[] {
  const actions: RequestAction[] = [];
  const isOwner = request.requesterId === user.id;
  const isEditable =
    isOwner &&
    EDITABLE_STATUSES.has(request.status) &&
    request.hodApprovedAt === null;

  if (isEditable) {
    actions.push(RequestAction.EDIT, RequestAction.UPLOAD_ATTACHMENT);
  }

  if (isOwner && request.status === RequestStatus.DRAFT) {
    actions.push(RequestAction.SUBMIT, RequestAction.DELETE_DRAFT);
  }

  const isAuthorizedHod =
    request.approvingHodId === user.id ||
    assignedDepartmentIds.includes(request.departmentId);

  if (
    request.status === RequestStatus.PENDING_HOD_APPROVAL &&
    permissions.includes(Permission.REQUESTS_APPROVE_BUSINESS) &&
    (permissions.includes(Permission.REQUESTS_READ_ALL) || isAuthorizedHod)
  ) {
    actions.push(RequestAction.HOD_APPROVE, RequestAction.HOD_REJECT);
  }

  if (
    request.status === RequestStatus.PENDING_TECH_REVIEW &&
    permissions.includes(Permission.REQUESTS_TRIAGE_PRODUCT)
  ) {
    actions.push(RequestAction.PRODUCT_TRIAGE);
  }

  if (
    ((request.status === RequestStatus.PENDING_TECH_REVIEW ||
      request.status === RequestStatus.UNDER_ASSESSMENT) &&
      request.type === RequestType.FEATURE &&
      permissions.includes(Permission.REQUESTS_TRIAGE_PRODUCT)) ||
    ((request.status === RequestStatus.PENDING_TECH_REVIEW ||
      request.status === RequestStatus.UNDER_ASSESSMENT ||
      request.status === RequestStatus.IN_QA) &&
      request.type === RequestType.DEFECT &&
      permissions.includes(Permission.REQUESTS_TEST))
  ) {
    actions.push(RequestAction.DECLINE_REQUEST);
  }

  if (
    (request.status === RequestStatus.PENDING_TECH_REVIEW ||
      request.status === RequestStatus.UNDER_ASSESSMENT) &&
    permissions.includes(Permission.REQUESTS_ASSESS_TECHNICAL)
  ) {
    actions.push(RequestAction.TECH_ASSESS);
  }

  if (
    (request.status === RequestStatus.ASSESSED ||
      request.status === RequestStatus.DEFERRED) &&
    (permissions.includes(Permission.REQUESTS_APPROVE_RELEASE) ||
      permissions.includes(Permission.REQUESTS_TRIAGE_PRODUCT))
  ) {
    actions.push(RequestAction.PRIORITIZE);
  }

  if (
    request.status === RequestStatus.APPROVED_FOR_PLANNING &&
    permissions.includes(Permission.REQUESTS_TRIAGE_PRODUCT)
  ) {
    actions.push(RequestAction.FINALIZE_REQUIREMENTS);
  }

  if (
    (request.status === RequestStatus.APPROVED_FOR_PLANNING ||
      request.status === RequestStatus.PLANNED) &&
    permissions.includes(Permission.REQUESTS_ASSESS_TECHNICAL)
  ) {
    actions.push(RequestAction.SCHEDULE_DEVELOPMENT);
  }

  if (
    request.status === RequestStatus.PLANNED &&
    permissions.includes(Permission.REQUESTS_IMPLEMENT)
  ) {
    actions.push(RequestAction.START_IMPLEMENTATION);
  }

  if (
    request.status === RequestStatus.IN_PROGRESS &&
    permissions.includes(Permission.REQUESTS_IMPLEMENT)
  ) {
    actions.push(RequestAction.COMPLETE_DEVELOPMENT);
  }

  if (
    request.status === RequestStatus.IN_QA &&
    permissions.includes(Permission.REQUESTS_TEST)
  ) {
    actions.push(RequestAction.QA_TEST);
  }

  if (
    request.status === RequestStatus.PENDING_UAT &&
    (isOwner ||
      permissions.includes(Permission.REQUESTS_TRIAGE_PRODUCT) ||
      (permissions.includes(Permission.REQUESTS_UAT) &&
        (permissions.includes(Permission.REQUESTS_READ_ALL) ||
          assignedDepartmentIds.includes(request.departmentId) ||
          user.departmentId === request.departmentId)) ||
      (permissions.includes(Permission.REQUESTS_APPROVE_BUSINESS) &&
        isAuthorizedHod))
  ) {
    actions.push(RequestAction.UAT_VERIFY);
  }

  if (
    request.status === RequestStatus.READY_FOR_RELEASE &&
    !request.releaseApprovedAt &&
    permissions.includes(Permission.REQUESTS_APPROVE_RELEASE)
  ) {
    actions.push(RequestAction.APPROVE_RELEASE);
  }

  if (
    request.status === RequestStatus.READY_FOR_RELEASE &&
    Boolean(request.releaseApprovedAt) &&
    (permissions.includes(Permission.REQUESTS_APPROVE_RELEASE) ||
      permissions.includes(Permission.REQUESTS_ASSESS_TECHNICAL))
  ) {
    actions.push(RequestAction.RECORD_RELEASE);
  }

  if (
    request.status === RequestStatus.RELEASED &&
    (isOwner ||
      permissions.includes(Permission.REQUESTS_APPROVE_RELEASE) ||
      permissions.includes(Permission.REQUESTS_ASSESS_TECHNICAL) ||
      permissions.includes(Permission.REQUESTS_TRIAGE_PRODUCT))
  ) {
    actions.push(RequestAction.CLOSE_REQUEST);
  }

  return actions;
}
