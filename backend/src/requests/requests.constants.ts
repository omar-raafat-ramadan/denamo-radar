import { RequestStatus } from '@prisma/client';

// ------------------------------------------------------------
// MARK: Attachment Limits & Allowed Formats
// ------------------------------------------------------------
export const MAX_ATTACHMENT_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB
export const MAX_DEFECT_ATTACHMENTS = 5;

export const DEFECT_ALLOWED_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.mp4',
  '.mov',
]);

export const DEFECT_ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'video/mp4',
  'video/quicktime',
]);

export const FEATURE_ALLOWED_EXTENSIONS = new Set([
  ...DEFECT_ALLOWED_EXTENSIONS,
  '.pdf',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.ppt',
  '.pptx',
  '.csv',
  '.txt',
]);

export const FEATURE_ALLOWED_MIME_TYPES = new Set([
  ...DEFECT_ALLOWED_MIME_TYPES,
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'text/csv',
  'text/plain',
]);

// ------------------------------------------------------------
// MARK: Editable Request Statuses
// ------------------------------------------------------------
export const EDITABLE_STATUSES = new Set<RequestStatus>([
  RequestStatus.DRAFT,
  RequestStatus.PENDING_HOD_APPROVAL,
]);

// ------------------------------------------------------------
// MARK: Available Request Actions
// ------------------------------------------------------------
export enum RequestAction {
  EDIT = 'EDIT',
  SUBMIT = 'SUBMIT',
  DELETE_DRAFT = 'DELETE_DRAFT',
  UPLOAD_ATTACHMENT = 'UPLOAD_ATTACHMENT',
  HOD_APPROVE = 'HOD_APPROVE',
  HOD_REJECT = 'HOD_REJECT',
  PRODUCT_TRIAGE = 'PRODUCT_TRIAGE',
  DECLINE_REQUEST = 'DECLINE_REQUEST',
  TECH_ASSESS = 'TECH_ASSESS',
  PRIORITIZE = 'PRIORITIZE',
  FINALIZE_REQUIREMENTS = 'FINALIZE_REQUIREMENTS',
  SCHEDULE_DEVELOPMENT = 'SCHEDULE_DEVELOPMENT',
  START_IMPLEMENTATION = 'START_IMPLEMENTATION',
  COMPLETE_DEVELOPMENT = 'COMPLETE_DEVELOPMENT',
  QA_TEST = 'QA_TEST',
  UAT_VERIFY = 'UAT_VERIFY',
  APPROVE_RELEASE = 'APPROVE_RELEASE',
  RECORD_RELEASE = 'RECORD_RELEASE',
  CLOSE_REQUEST = 'CLOSE_REQUEST',
}

// ------------------------------------------------------------
// MARK: Request History Actions
// ------------------------------------------------------------
export enum RequestHistoryAction {
  SUBMIT = 'SUBMIT',
  CRITICAL_ESCALATION = 'CRITICAL_ESCALATION',
  HOD_APPROVE = 'HOD_APPROVE',
  HOD_REJECT = 'HOD_REJECT',
  TRIAGE = 'TRIAGE',
  DECLINE = 'DECLINE',
  ASSESS = 'ASSESS',
  PRIORITIZE_APPROVE = 'PRIORITIZE_APPROVE',
  PRIORITIZE_DEFER = 'PRIORITIZE_DEFER',
  PRIORITIZE_DECLINE = 'PRIORITIZE_DECLINE',
  FINALIZE_REQUIREMENTS = 'FINALIZE_REQUIREMENTS',
  SCHEDULE_DEVELOPMENT = 'SCHEDULE_DEVELOPMENT',
  START_DEVELOPMENT = 'START_DEVELOPMENT',
  COMPLETE_DEVELOPMENT = 'COMPLETE_DEVELOPMENT',
  QA_PASS = 'QA_PASS',
  QA_FAIL = 'QA_FAIL',
  UAT_APPROVE = 'UAT_APPROVE',
  UAT_REJECT = 'UAT_REJECT',
  APPROVE_RELEASE = 'APPROVE_RELEASE',
  RECORD_RELEASE = 'RECORD_RELEASE',
  CLOSE = 'CLOSE',
}

/** Actor and status context written to `request_history` in the same transaction as the status change. */
export interface RequestHistoryInput {
  actorId: string;
  action: RequestHistoryAction;
  fromStatus: RequestStatus | null;
  comment?: string | null;
}

// ------------------------------------------------------------
// MARK: Uploaded File Interface
// ------------------------------------------------------------
export interface UploadedRequestFile {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}
