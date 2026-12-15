import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import {
  AffectedDepartmentOption,
  BusinessImpact,
  DevelopmentPlanType,
  PrioritizationDecision,
  QaResultStatus,
  RequestPriority,
  RequestStatus,
  RequestType,
  Role,
  TechnicalSeverity,
  UatResultStatus,
} from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Permission } from '../auth/permissions/permissions.constants.js';
import {
  MAX_ATTACHMENT_SIZE_BYTES,
  RequestAction,
  RequestHistoryAction,
} from './requests.constants.js';
import { RequestAccessService } from './request-access.service.js';
import { RequestAttachmentsService } from './request-attachments.service.js';
import { RequestDeliveryService } from './request-delivery.service.js';
import { RequestIntakeService } from './request-intake.service.js';
import { RequestNotificationsService } from './request-notifications.service.js';
import { RequestQueriesService } from './request-queries.service.js';
import { RequestsService } from './requests.service.js';

describe('Requests Services (Epic 04 — Request Management)', () => {
  let service: RequestsService;
  let queriesService: RequestQueriesService;
  let intakeService: RequestIntakeService;
  let deliveryService: RequestDeliveryService;
  let attachmentsService: RequestAttachmentsService;
  let repository: {
    findRequesterContext: ReturnType<typeof vi.fn>;
    findGearModuleById: ReturnType<typeof vi.fn>;
    findHodAssignedDepartmentIds: ReturnType<typeof vi.fn>;
    findActiveReasonByIdAndType: ReturnType<typeof vi.fn>;
    findTechReviewerEmails: ReturnType<typeof vi.fn>;
    findActiveDeveloperById: ReturnType<typeof vi.fn>;
    findQaEngineerEmails: ReturnType<typeof vi.fn>;
    createDraft: ReturnType<typeof vi.fn>;
    createAndSubmit: ReturnType<typeof vi.fn>;
    submitDraft: ReturnType<typeof vi.fn>;
    findManyPaginated: ReturnType<typeof vi.fn>;
    findQaQueuePaginated: ReturnType<typeof vi.fn>;
    recordQaResultAndUpdateRequest: ReturnType<typeof vi.fn>;
    findUatQueuePaginated: ReturnType<typeof vi.fn>;
    recordUatResultAndUpdateRequest: ReturnType<typeof vi.fn>;
    findHistoryByRequestId: ReturnType<typeof vi.fn>;
    getDashboardStats: ReturnType<typeof vi.fn>;
    getPipelineBreakdown: ReturnType<typeof vi.fn>;
    findById: ReturnType<typeof vi.fn>;
    findRawWithAttachments: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
    transitionRequest: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
    addAttachment: ReturnType<typeof vi.fn>;
    findAttachmentById: ReturnType<typeof vi.fn>;
    deleteAttachment: ReturnType<typeof vi.fn>;
  };
  let permissionsService: {
    getPermissionsForRole: ReturnType<typeof vi.fn>;
  };
  let mailService: {
    sendNotificationEmail: ReturnType<typeof vi.fn>;
  };
  let notificationsService: {
    createManySafely: ReturnType<typeof vi.fn>;
  };

  const requesterUser = {
    id: 'user-1',
    email: 'emp@yourparts.com',
    role: Role.REQUESTER,
    departmentId: 'dept-1',
    sessionId: 'sess-1',
  };

  const hodUser = {
    id: 'hod-1',
    email: 'hod@yourparts.com',
    role: Role.DEPARTMENT_HOD,
    departmentId: 'dept-1',
    sessionId: 'sess-2',
  };

  const otherUser = {
    id: 'user-2',
    email: 'other@yourparts.com',
    role: Role.REQUESTER,
    departmentId: 'dept-2',
    sessionId: 'sess-3',
  };

  const completeDefectDraft = {
    id: 'req-1',
    type: RequestType.DEFECT,
    status: RequestStatus.DRAFT,
    requesterId: requesterUser.id,
    departmentId: 'dept-1',
    approvingHodId: 'hod-1',
    hodApprovedAt: null,
    gearModuleId: 'mod-1',
    gearModule: { id: 'mod-1', name: 'Sales & Customers', isOther: false, isActive: true },
    gearModuleOther: null,
    title: 'VAT miscalculation',
    businessImpact: BusinessImpact.HIGH,
    affectedScreen: 'Invoices',
    stepsToReproduce: '1. Open invoice',
    actualResult: 'Wrong VAT',
    expectedResult: 'Correct VAT',
    issueFrequency: 'Always',
    whoIsAffected: 'Finance',
    deviceBrowser: 'Chrome',
    workaroundAvailable: false,
    workaroundDescription: null,
    currentProcessPainPoint: null,
    requestedFunctionality: null,
    expectedBusinessOutcome: null,
    affectedDepartments: [],
    attachments: [{ id: 'att-1', storagePath: '/tmp/a.png' }],
  };

  beforeEach(() => {
    repository = {
      findRequesterContext: vi.fn().mockResolvedValue({
        id: requesterUser.id,
        name: 'Employee',
        email: requesterUser.email,
        departmentId: 'dept-1',
        department: {
          id: 'dept-1',
          name: 'Finance',
          hodId: 'hod-1',
          hod: { id: 'hod-1', name: 'Finance HOD', email: 'hod@yourparts.com', role: Role.DEPARTMENT_HOD },
        },
      }),
      findGearModuleById: vi.fn().mockResolvedValue({
        id: 'mod-1',
        name: 'Sales & Customers',
        isOther: false,
        isActive: true,
      }),
      findHodAssignedDepartmentIds: vi.fn().mockResolvedValue(['dept-1']),
      findActiveReasonByIdAndType: vi.fn(),
      findTechReviewerEmails: vi
        .fn()
        .mockResolvedValue(['tech.hod@yourparts.com', 'em@yourparts.com']),
      findActiveDeveloperById: vi.fn().mockResolvedValue({
        id: 'dev-1',
        name: 'Dev One',
        email: 'dev@yourparts.com',
        role: Role.DEVELOPER,
      }),
      findQaEngineerEmails: vi.fn().mockResolvedValue(['qa@yourparts.com']),
      createDraft: vi.fn(),
      createAndSubmit: vi.fn(),
      submitDraft: vi.fn(),
      findManyPaginated: vi.fn(),
      findQaQueuePaginated: vi.fn(),
      recordQaResultAndUpdateRequest: vi.fn(),
      findUatQueuePaginated: vi.fn(),
      recordUatResultAndUpdateRequest: vi.fn(),
      findHistoryByRequestId: vi.fn().mockResolvedValue([]),
      getDashboardStats: vi.fn(),
      getPipelineBreakdown: vi.fn(),
      findById: vi.fn(),
      findRawWithAttachments: vi.fn(),
      update: vi.fn(),
      transitionRequest: vi.fn(),
      delete: vi.fn(),
      addAttachment: vi.fn(),
      findAttachmentById: vi.fn(),
      deleteAttachment: vi.fn(),
    };

    permissionsService = {
      getPermissionsForRole: vi.fn().mockResolvedValue([
        Permission.REQUESTS_CREATE,
        Permission.REQUESTS_READ_OWN,
      ]),
    };

    mailService = {
      sendNotificationEmail: vi.fn().mockResolvedValue(undefined),
    };

    notificationsService = {
      createManySafely: vi.fn().mockResolvedValue(undefined),
    };

    const i18n = { t: vi.fn((key: string) => key) };
    const access = new RequestAccessService(
      repository as never,
      permissionsService as never,
      i18n as never,
    );
    const notifications = new RequestNotificationsService(
      repository as never,
      mailService as never,
      notificationsService as never,
    );

    service = new RequestsService(
      repository as never,
      mailService as never,
      access,
      notifications,
      i18n as never,
    );
    queriesService = new RequestQueriesService(
      repository as never,
      access,
      i18n as never,
    );
    intakeService = new RequestIntakeService(
      repository as never,
      mailService as never,
      access,
      notifications,
      i18n as never,
    );
    deliveryService = new RequestDeliveryService(
      repository as never,
      mailService as never,
      access,
      notifications,
      i18n as never,
    );
    attachmentsService = new RequestAttachmentsService(
      repository as never,
      access,
      i18n as never,
    );
  });

  // ------------------------------------------------------------
  // MARK: Form Context & Drafts
  // ------------------------------------------------------------
  it('returns auto-populated requester, department, and approving HOD', async () => {
    const context = await queriesService.getFormContext(requesterUser);

    expect(context.requester.id).toBe(requesterUser.id);
    expect(context.department.name).toBe('Finance');
    expect(context.approvingHod?.id).toBe('hod-1');
  });

  it('saves an incomplete request as a draft without generating a tracking ID', async () => {
    repository.createDraft.mockResolvedValue({
      id: 'draft-1',
      trackingId: null,
      status: RequestStatus.DRAFT,
      type: RequestType.DEFECT,
    });

    const result = await service.create(requesterUser, {
      type: RequestType.DEFECT,
      title: 'WIP defect',
    });

    expect(repository.createDraft).toHaveBeenCalledOnce();
    expect(result.request.status).toBe(RequestStatus.DRAFT);
    expect(result.request.trackingId).toBeNull();
  });

  // ------------------------------------------------------------
  // MARK: Submit Defect Request & Routing
  // ------------------------------------------------------------
  it('rejects submitting a defect draft with no evidence attachment', async () => {
    repository.findRawWithAttachments.mockResolvedValue({
      ...completeDefectDraft,
      attachments: [],
    });

    await expect(service.submit('req-1', requesterUser)).rejects.toThrow(
      BadRequestException,
    );
  });

  it('routes a normal defect to PENDING_HOD_APPROVAL with approving HOD as owner and sends receipt + HOD notification', async () => {
    repository.findRawWithAttachments.mockResolvedValue({
      ...completeDefectDraft,
      requester: { id: requesterUser.id, email: requesterUser.email },
      department: {
        id: 'dept-1',
        name: 'Finance',
        hodId: 'hod-1',
        hod: { id: 'hod-1', email: 'hod@yourparts.com' },
      },
    });
    repository.submitDraft.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      type: RequestType.DEFECT,
      businessImpact: BusinessImpact.HIGH,
      requesterId: requesterUser.id,
      currentOwnerId: 'hod-1',
      approvingHodId: 'hod-1',
      status: RequestStatus.PENDING_HOD_APPROVAL,
      requester: { email: 'emp@yourparts.com' },
      approvingHod: { id: 'hod-1', email: 'hod@yourparts.com' },
    });

    const result = await service.submit('req-1', requesterUser);

    expect(repository.submitDraft).toHaveBeenCalledWith(
      'req-1',
      RequestType.DEFECT,
      RequestStatus.PENDING_HOD_APPROVAL,
      'hod-1',
      expect.objectContaining({
        actorId: requesterUser.id,
        action: RequestHistoryAction.SUBMIT,
        fromStatus: RequestStatus.DRAFT,
      }),
      'hod-1',
    );
    expect(result.request.trackingId).toBe('DEF-00001');
    expect(mailService.sendNotificationEmail).toHaveBeenCalledTimes(2);
  });

  it('routes a CRITICAL defect directly to PENDING_TECH_REVIEW and notifies requester + Tech + HOD', async () => {
    repository.findRawWithAttachments.mockResolvedValue({
      ...completeDefectDraft,
      businessImpact: BusinessImpact.CRITICAL,
      requester: { id: requesterUser.id, email: requesterUser.email },
      department: {
        id: 'dept-1',
        name: 'Finance',
        hodId: 'hod-1',
        hod: { id: 'hod-1', email: 'hod@yourparts.com' },
      },
    });
    repository.submitDraft.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00002',
      title: 'VAT miscalculation',
      type: RequestType.DEFECT,
      businessImpact: BusinessImpact.CRITICAL,
      requesterId: requesterUser.id,
      currentOwnerId: null,
      approvingHodId: 'hod-1',
      status: RequestStatus.PENDING_TECH_REVIEW,
      department: { id: 'dept-1', name: 'Finance' },
      requester: { email: 'emp@yourparts.com' },
      approvingHod: { id: 'hod-1', email: 'hod@yourparts.com' },
    });

    await service.submit('req-1', requesterUser);

    expect(repository.submitDraft).toHaveBeenCalledWith(
      'req-1',
      RequestType.DEFECT,
      RequestStatus.PENDING_TECH_REVIEW,
      null,
      expect.objectContaining({
        actorId: requesterUser.id,
        action: RequestHistoryAction.SUBMIT,
        fromStatus: RequestStatus.DRAFT,
      }),
      'hod-1',
    );
    expect(mailService.sendNotificationEmail).toHaveBeenCalledTimes(3);
  });

  it('rejects submitting a request whose title is outside 8-120 characters', async () => {
    await expect(
      service.create(requesterUser, {
        type: RequestType.FEATURE,
        submit: true,
        gearModuleId: 'mod-1',
        title: 'Short',
        businessImpact: BusinessImpact.MEDIUM,
        currentProcessPainPoint: 'Manual CSV exports',
        requestedFunctionality: 'Real-time alert',
        expectedBusinessOutcome: 'Faster approvals',
        affectedDepartments: [AffectedDepartmentOption.COMMERCIAL],
      }),
    ).rejects.toThrow(BadRequestException);

    await expect(
      service.create(requesterUser, {
        type: RequestType.FEATURE,
        submit: true,
        gearModuleId: 'mod-1',
        title: 'A'.repeat(121),
        businessImpact: BusinessImpact.MEDIUM,
        currentProcessPainPoint: 'Manual CSV exports',
        requestedFunctionality: 'Real-time alert',
        expectedBusinessOutcome: 'Faster approvals',
        affectedDepartments: [AffectedDepartmentOption.COMMERCIAL],
      }),
    ).rejects.toThrow(BadRequestException);
  });

  // ------------------------------------------------------------
  // MARK: Submit New Feature Request
  // ------------------------------------------------------------
  it('requires at least one affected department when submitting a feature request', async () => {
    await expect(
      service.create(requesterUser, {
        type: RequestType.FEATURE,
        submit: true,
        gearModuleId: 'mod-1',
        title: 'Credit limit warning',
        businessImpact: BusinessImpact.MEDIUM,
        currentProcessPainPoint: 'Manual CSV exports',
        requestedFunctionality: 'Real-time alert',
        expectedBusinessOutcome: 'Faster approvals',
        affectedDepartments: [],
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('submits a valid feature request and routes it to PENDING_HOD_APPROVAL', async () => {
    repository.createAndSubmit.mockResolvedValue({
      id: 'feat-1',
      trackingId: 'FEAT-00001',
      status: RequestStatus.PENDING_HOD_APPROVAL,
    });

    const result = await service.create(requesterUser, {
      type: RequestType.FEATURE,
      submit: true,
      gearModuleId: 'mod-1',
      title: 'Credit limit warning',
      businessImpact: BusinessImpact.MEDIUM,
      currentProcessPainPoint: 'Manual CSV exports',
      requestedFunctionality: 'Real-time alert',
      expectedBusinessOutcome: 'Faster approvals',
      affectedDepartments: [AffectedDepartmentOption.COMMERCIAL],
    });

    expect(repository.createAndSubmit).toHaveBeenCalledOnce();
    expect(result.request.trackingId).toBe('FEAT-00001');
  });

  // ------------------------------------------------------------
  // MARK: Edit Request Rules
  // ------------------------------------------------------------
  it('blocks non-owners from editing a request', async () => {
    repository.findRawWithAttachments.mockResolvedValue(completeDefectDraft);

    await expect(
      service.update('req-1', otherUser, { title: 'Hacked title' }),
    ).rejects.toThrow(ForbiddenException);
  });

  it('blocks editing after HOD approval', async () => {
    repository.findRawWithAttachments.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PENDING_PRODUCT_TRIAGE,
      hodApprovedAt: new Date(),
    });

    await expect(
      service.update('req-1', requesterUser, { title: 'Late edit' }),
    ).rejects.toThrow(ForbiddenException);
  });

  // ------------------------------------------------------------
  // MARK: Attachment Validation
  // ------------------------------------------------------------
  it('rejects unsupported file formats on defect attachment upload', async () => {
    repository.findRawWithAttachments.mockResolvedValue(completeDefectDraft);

    await expect(
      attachmentsService.uploadAttachment('req-1', requesterUser, {
        originalname: 'report.pdf',
        mimetype: 'application/pdf',
        size: 1024,
        buffer: Buffer.from('pdf'),
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('rejects attachments exceeding 100 MB', async () => {
    repository.findRawWithAttachments.mockResolvedValue(completeDefectDraft);

    await expect(
      attachmentsService.uploadAttachment('req-1', requesterUser, {
        originalname: 'video.mp4',
        mimetype: 'video/mp4',
        size: MAX_ATTACHMENT_SIZE_BYTES + 1,
        buffer: Buffer.alloc(1),
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('rejects more than 5 evidence files on a defect request', async () => {
    repository.findRawWithAttachments.mockResolvedValue({
      ...completeDefectDraft,
      attachments: Array.from({ length: 5 }, (_, i) => ({
        id: `att-${i}`,
        storagePath: `/tmp/${i}.png`,
      })),
    });

    await expect(
      attachmentsService.uploadAttachment('req-1', requesterUser, {
        originalname: '6th.png',
        mimetype: 'image/png',
        size: 1024,
        buffer: Buffer.from('png'),
      }),
    ).rejects.toThrow(BadRequestException);
  });

  // ------------------------------------------------------------
  // MARK: View My Requests & Details
  // ------------------------------------------------------------
  it('scopes findMine strictly to the authenticated requester', async () => {
    repository.findManyPaginated.mockResolvedValue({
      items: [],
      meta: { total: 0, page: 1, limit: 20, totalPages: 0 },
    });

    await queriesService.findMine(requesterUser, {
      status: RequestStatus.PENDING_HOD_APPROVAL,
      type: RequestType.DEFECT,
    });

    expect(repository.findManyPaginated).toHaveBeenCalledWith(
      {
        AND: [
          { requesterId: requesterUser.id },
          { status: RequestStatus.PENDING_HOD_APPROVAL },
          { type: RequestType.DEFECT },
        ],
      },
      1,
      20,
    );
  });

  it('returns request details with availableActions for department HOD', async () => {
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_DEPARTMENT,
      Permission.REQUESTS_APPROVE_BUSINESS,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PENDING_HOD_APPROVAL,
      releaseVersion: 'v1.2.0',
      releaseNotes: 'Hotfix',
      releasedAt: new Date('2026-12-20T00:00:00.000Z'),
      attachments: [
        {
          id: 'att-1',
          originalName: 'bug.png',
          mimeType: 'image/png',
          size: 512,
          createdAt: new Date(),
        },
      ],
    });

    const detail = await queriesService.findOne('req-1', hodUser);

    expect(detail.availableActions).toContain(RequestAction.HOD_APPROVE);
    expect(detail.availableActions).toContain(RequestAction.HOD_REJECT);
    expect(detail.releaseInfo?.version).toBe('v1.2.0');
    expect(detail.attachments[0].downloadUrl).toBe(
      '/requests/req-1/attachments/att-1',
    );
  });

  it('prevents other users from viewing someone else’s draft', async () => {
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_ALL,
    ]);
    repository.findById.mockResolvedValue(completeDefectDraft);

    await expect(queriesService.findOne('req-1', hodUser)).rejects.toThrow(
      ForbiddenException,
    );
  });

  it('throws NotFoundException when request does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(queriesService.findOne('missing-id', requesterUser)).rejects.toThrow(
      NotFoundException,
    );
  });

  // ------------------------------------------------------------
  // MARK: HOD Approval & Rejection
  // ------------------------------------------------------------
  it('lists non-draft requests across all departments assigned to the HOD', async () => {
    repository.findHodAssignedDepartmentIds.mockResolvedValue([
      'dept-1',
      'dept-2',
    ]);
    repository.findManyPaginated.mockResolvedValue({
      items: [
        { id: 'req-1', status: RequestStatus.PENDING_HOD_APPROVAL },
        { id: 'req-2', status: RequestStatus.PENDING_TECH_REVIEW },
      ],
      meta: { total: 2, page: 1, limit: 20, totalPages: 1 },
    });

    const result = await queriesService.findDepartmentRequests(hodUser, {});

    expect(repository.findManyPaginated).toHaveBeenCalledWith(
      {
        AND: [
          {
            departmentId: { in: ['dept-1', 'dept-2'] },
            status: { not: RequestStatus.DRAFT },
          },
        ],
      },
      1,
      20,
    );
    expect(result.items[0].isPendingApproval).toBe(true);
    expect(result.items[1].isPendingApproval).toBe(false);
  });

  it('approves a Pending HOD Approval request, routes to Tech Review, and notifies requester + Tech', async () => {
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_DEPARTMENT,
      Permission.REQUESTS_APPROVE_BUSINESS,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      trackingId: 'DEF-00001',
      status: RequestStatus.PENDING_HOD_APPROVAL,
      requester: { id: requesterUser.id, email: requesterUser.email },
      department: { id: 'dept-1', name: 'Finance', hodId: hodUser.id },
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      status: RequestStatus.PENDING_TECH_REVIEW,
    });

    const result = await intakeService.hodApprove('req-1', hodUser);

    expect(repository.transitionRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        status: RequestStatus.PENDING_TECH_REVIEW,
        hodDecisionById: hodUser.id,
        currentOwnerId: null,
      }),
      expect.objectContaining({
        actorId: hodUser.id,
        action: RequestHistoryAction.HOD_APPROVE,
        fromStatus: RequestStatus.PENDING_HOD_APPROVAL,
      }),
    );
    expect(mailService.sendNotificationEmail).toHaveBeenCalledTimes(2);
    expect(result.request.status).toBe(RequestStatus.PENDING_TECH_REVIEW);
  });

  it('blocks an unauthorized HOD from approving another department’s request', async () => {
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_DEPARTMENT,
      Permission.REQUESTS_APPROVE_BUSINESS,
    ]);
    repository.findHodAssignedDepartmentIds.mockResolvedValue(['dept-99']);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PENDING_HOD_APPROVAL,
      approvingHodId: 'another-hod',
      department: { id: 'dept-1', name: 'Finance', hodId: 'another-hod' },
    });

    await expect(intakeService.hodApprove('req-1', hodUser)).rejects.toThrow(
      ForbiddenException,
    );
  });

  it('rejects a Pending HOD Approval request with a valid HOD_REJECTION reason and notifies requester', async () => {
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_DEPARTMENT,
      Permission.REQUESTS_APPROVE_BUSINESS,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      trackingId: 'DEF-00001',
      status: RequestStatus.PENDING_HOD_APPROVAL,
      requester: { id: requesterUser.id, email: requesterUser.email },
      department: { id: 'dept-1', name: 'Finance', hodId: hodUser.id },
    });
    repository.findActiveReasonByIdAndType.mockResolvedValue({
      id: 'reason-1',
      label: 'Not aligned with department priorities',
      type: 'HOD_REJECTION',
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      status: RequestStatus.HOD_REJECTED,
    });

    const result = await intakeService.hodReject('req-1', hodUser, {
      reasonId: 'reason-1',
      comment: 'Revisit next quarter',
    });

    expect(repository.transitionRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        status: RequestStatus.HOD_REJECTED,
        decisionReasonId: 'reason-1',
        decisionComment: 'Revisit next quarter',
        hodDecisionById: hodUser.id,
        currentOwnerId: requesterUser.id,
      }),
      expect.objectContaining({
        actorId: hodUser.id,
        action: RequestHistoryAction.HOD_REJECT,
        comment: 'Revisit next quarter',
      }),
    );
    expect(mailService.sendNotificationEmail).toHaveBeenCalledTimes(1);
    expect(result.request.status).toBe(RequestStatus.HOD_REJECTED);
  });

  it('rejects HOD rejection when reason is invalid or not an active HOD_REJECTION reason', async () => {
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_DEPARTMENT,
      Permission.REQUESTS_APPROVE_BUSINESS,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PENDING_HOD_APPROVAL,
      requester: { id: requesterUser.id, email: requesterUser.email },
      department: { id: 'dept-1', name: 'Finance', hodId: hodUser.id },
    });
    repository.findActiveReasonByIdAndType.mockResolvedValue(null);

    await expect(
      intakeService.hodReject('req-1', hodUser, { reasonId: 'bad-reason' }),
    ).rejects.toThrow(BadRequestException);
  });

  // ------------------------------------------------------------
  // MARK: Product Triage & Decline
  // ------------------------------------------------------------
  it('lists Pending Tech Review requests in intake queue and flags expedited critical defects', async () => {
    repository.findManyPaginated.mockResolvedValue({
      items: [
        {
          id: 'req-crit',
          type: RequestType.DEFECT,
          businessImpact: BusinessImpact.CRITICAL,
          status: RequestStatus.PENDING_TECH_REVIEW,
          hodApprovedAt: null,
        },
        {
          id: 'req-hod',
          type: RequestType.FEATURE,
          businessImpact: BusinessImpact.CRITICAL,
          status: RequestStatus.PENDING_TECH_REVIEW,
          hodApprovedAt: new Date(),
        },
      ],
      meta: { total: 2, page: 1, limit: 20, totalPages: 1 },
    });

    const queue = await queriesService.findIntakeQueue({});

    expect(queue.items[0].isExpeditedCriticalDefect).toBe(true);
    expect(queue.items[1].isExpeditedCriticalDefect).toBe(false);
  });

  it('triages a Pending Tech Review request and moves it to UNDER_ASSESSMENT', async () => {
    const poUser = {
      id: 'po-1',
      email: 'po@yourparts.com',
      role: Role.PRODUCT_OWNER,
      departmentId: 'dept-1',
      sessionId: 'sess-po',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PENDING_TECH_REVIEW,
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      status: RequestStatus.UNDER_ASSESSMENT,
      assignedTeam: 'Backend Engineering',
    });

    const result = await intakeService.triage('req-1', poUser, {
      gearModuleId: 'mod-1',
      assignedTeam: 'Backend Engineering',
      triageNotes: 'Validated completeness',
    });

    expect(repository.transitionRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        status: RequestStatus.UNDER_ASSESSMENT,
        triagedById: 'po-1',
        assignedTeam: 'Backend Engineering',
      }),
      expect.objectContaining({
        actorId: 'po-1',
        action: RequestHistoryAction.TRIAGE,
      }),
    );
    expect(result.request.status).toBe(RequestStatus.UNDER_ASSESSMENT);
  });

  it('allows Product Owner to decline a FEATURE request with FEATURE_DECLINE reason and notifies requester', async () => {
    const poUser = {
      id: 'po-1',
      email: 'po@yourparts.com',
      role: Role.PRODUCT_OWNER,
      departmentId: 'dept-1',
      sessionId: 'sess-po',
    };
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_TRIAGE_PRODUCT,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      type: RequestType.FEATURE,
      trackingId: 'FEAT-00001',
      status: RequestStatus.PENDING_TECH_REVIEW,
      requester: { id: requesterUser.id, email: requesterUser.email },
    });
    repository.findActiveReasonByIdAndType.mockResolvedValue({
      id: 'reason-feat',
      label: 'Out of product roadmap scope',
      type: 'FEATURE_DECLINE',
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'FEAT-00001',
      title: 'Feature',
      status: RequestStatus.FEATURE_DECLINED,
    });

    const result = await intakeService.decline('req-1', poUser, {
      reasonId: 'reason-feat',
      comment: 'Not planned for 2026',
    });

    expect(result.request.status).toBe(RequestStatus.FEATURE_DECLINED);
    expect(mailService.sendNotificationEmail).toHaveBeenCalledTimes(1);
  });

  it('prevents Product Owner from declining a DEFECT request (QA permission required)', async () => {
    const poUser = {
      id: 'po-1',
      email: 'po@yourparts.com',
      role: Role.PRODUCT_OWNER,
      departmentId: 'dept-1',
      sessionId: 'sess-po',
    };
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_TRIAGE_PRODUCT,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      type: RequestType.DEFECT,
      status: RequestStatus.PENDING_TECH_REVIEW,
      requester: { id: requesterUser.id, email: requesterUser.email },
    });

    await expect(
      intakeService.decline('req-1', poUser, { reasonId: 'reason-def' }),
    ).rejects.toThrow(ForbiddenException);
  });

  // ------------------------------------------------------------
  // MARK: Assessment & Planning
  // ------------------------------------------------------------
  it('saves technical assessment for a defect and moves it to ASSESSED', async () => {
    const emUser = {
      id: 'em-1',
      email: 'em@yourparts.com',
      role: Role.ENGINEERING_MANAGER,
      departmentId: 'dept-1',
      sessionId: 'sess-em',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.UNDER_ASSESSMENT,
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      status: RequestStatus.ASSESSED,
      technicalSeverity: TechnicalSeverity.HIGH,
      estimatedEffort: '3 days',
    });

    const result = await intakeService.assess('req-1', emUser, {
      isReproducible: true,
      reproducibilityNotes: 'Reproduced on staging',
      technicalImpact: 'VAT ledger calculation',
      technicalRisks: 'Regression on tax rules',
      technicalDependencies: 'Tax API v2',
      estimatedEffort: '3 days',
      technicalSeverity: TechnicalSeverity.HIGH,
    });

    expect(repository.transitionRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        status: RequestStatus.ASSESSED,
        isReproducible: true,
        assessedById: 'em-1',
        technicalSeverity: TechnicalSeverity.HIGH,
      }),
      expect.objectContaining({
        actorId: 'em-1',
        action: RequestHistoryAction.ASSESS,
      }),
    );
    expect(result.request.status).toBe(RequestStatus.ASSESSED);
  });

  it('requires reproducibility when assessing a defect', async () => {
    const emUser = {
      id: 'em-1',
      email: 'em@yourparts.com',
      role: Role.ENGINEERING_MANAGER,
      departmentId: 'dept-1',
      sessionId: 'sess-em',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.UNDER_ASSESSMENT,
    });

    await expect(
      intakeService.assess('req-1', emUser, {
        technicalImpact: 'VAT ledger',
        estimatedEffort: '2 days',
        technicalSeverity: TechnicalSeverity.MEDIUM,
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('approves and prioritizes an assessed request into APPROVED_FOR_PLANNING', async () => {
    const techHod = {
      id: 'tech-hod-1',
      email: 'tech.hod@yourparts.com',
      role: Role.TECH_HOD,
      departmentId: 'dept-1',
      sessionId: 'sess-th',
    };
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_APPROVE_RELEASE,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.ASSESSED,
      requester: { id: requesterUser.id, email: requesterUser.email },
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      status: RequestStatus.APPROVED_FOR_PLANNING,
      priority: RequestPriority.HIGH,
    });

    const result = await intakeService.prioritize('req-1', techHod, {
      decision: PrioritizationDecision.APPROVE,
      priority: RequestPriority.HIGH,
    });

    expect(result.request.status).toBe(RequestStatus.APPROVED_FOR_PLANNING);
    expect(result.request.priority).toBe(RequestPriority.HIGH);
  });

  it('defers an assessed request with a mandatory reason and notifies requester', async () => {
    const techHod = {
      id: 'tech-hod-1',
      email: 'tech.hod@yourparts.com',
      role: Role.TECH_HOD,
      departmentId: 'dept-1',
      sessionId: 'sess-th',
    };
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_APPROVE_RELEASE,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      trackingId: 'DEF-00001',
      status: RequestStatus.ASSESSED,
      requester: { id: requesterUser.id, email: requesterUser.email },
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      status: RequestStatus.DEFERRED,
      deferralReason: 'Deferred to Q3',
    });

    const result = await intakeService.prioritize('req-1', techHod, {
      decision: PrioritizationDecision.DEFER,
      deferralReason: 'Deferred to Q3',
      comment: 'Pending ERP v2',
    });

    expect(result.request.status).toBe(RequestStatus.DEFERRED);
    expect(mailService.sendNotificationEmail).toHaveBeenCalledTimes(1);
  });

  it('finalizes requirements with Definition of Ready confirmed and moves request to PLANNED', async () => {
    const poUser = {
      id: 'po-1',
      email: 'po@yourparts.com',
      role: Role.PRODUCT_OWNER,
      departmentId: 'dept-1',
      sessionId: 'sess-po',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.APPROVED_FOR_PLANNING,
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      status: RequestStatus.PLANNED,
      definitionOfReadyConfirmed: true,
    });

    const result = await intakeService.finalizeRequirements('req-1', poUser, {
      finalizedSpecification: 'Finalized VAT calculation spec',
      acceptanceCriteria: '- VAT calculated once per line item',
      definitionOfReadyConfirmed: true,
      stakeholdersConsulted: 'Finance HOD',
    });

    expect(result.request.status).toBe(RequestStatus.PLANNED);
  });

  it('blocks moving to PLANNED when Definition of Ready is not confirmed', async () => {
    const poUser = {
      id: 'po-1',
      email: 'po@yourparts.com',
      role: Role.PRODUCT_OWNER,
      departmentId: 'dept-1',
      sessionId: 'sess-po',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.APPROVED_FOR_PLANNING,
    });

    await expect(
      intakeService.finalizeRequirements('req-1', poUser, {
        finalizedSpecification: 'Finalized spec',
        acceptanceCriteria: '- Criteria',
        definitionOfReadyConfirmed: false,
      }),
    ).rejects.toThrow(BadRequestException);
  });

  // ------------------------------------------------------------
  // MARK: Development Management
  // ------------------------------------------------------------
  it('schedules a planned request into a sprint with a developer assignment', async () => {
    const emUser = {
      id: 'em-1',
      email: 'em@yourparts.com',
      role: Role.ENGINEERING_MANAGER,
      departmentId: 'dept-1',
      sessionId: 'sess-em',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PLANNED,
      assignedDeveloperId: null,
      currentOwnerId: null,
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      status: RequestStatus.PLANNED,
      developmentPlanType: DevelopmentPlanType.SPRINT,
      sprintName: 'Sprint 24',
      assignedDeveloperId: 'dev-1',
    });

    const result = await deliveryService.scheduleDevelopment('req-1', emUser, {
      developmentPlanType: DevelopmentPlanType.SPRINT,
      sprintName: 'Sprint 24',
      assignedDeveloperId: 'dev-1',
    });

    expect(result.request.sprintName).toBe('Sprint 24');
    expect(result.request.assignedDeveloperId).toBe('dev-1');
    expect(repository.transitionRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        developmentPlanType: DevelopmentPlanType.SPRINT,
        sprintName: 'Sprint 24',
        assignedDeveloperId: 'dev-1',
        currentOwnerId: 'dev-1',
        scheduledById: 'em-1',
      }),
      expect.objectContaining({
        actorId: 'em-1',
        action: RequestHistoryAction.SCHEDULE_DEVELOPMENT,
      }),
    );
  });

  it('requires sprint name when scheduling into a SPRINT', async () => {
    const emUser = {
      id: 'em-1',
      email: 'em@yourparts.com',
      role: Role.ENGINEERING_MANAGER,
      departmentId: 'dept-1',
      sessionId: 'sess-em',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PLANNED,
    });

    await expect(
      deliveryService.scheduleDevelopment('req-1', emUser, {
        developmentPlanType: DevelopmentPlanType.SPRINT,
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('starts development on a planned request and moves it to IN_PROGRESS', async () => {
    const devUser = {
      id: 'dev-1',
      email: 'dev@yourparts.com',
      role: Role.DEVELOPER,
      departmentId: 'dept-1',
      sessionId: 'sess-dev',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PLANNED,
      assignedDeveloperId: 'dev-1',
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      status: RequestStatus.IN_PROGRESS,
      assignedDeveloperId: 'dev-1',
    });

    const result = await deliveryService.startDevelopment('req-1', devUser);

    expect(result.request.status).toBe(RequestStatus.IN_PROGRESS);
    expect(repository.transitionRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        status: RequestStatus.IN_PROGRESS,
        assignedDeveloperId: 'dev-1',
        currentOwnerId: 'dev-1',
      }),
      expect.objectContaining({
        actorId: 'dev-1',
        action: RequestHistoryAction.START_DEVELOPMENT,
        fromStatus: RequestStatus.PLANNED,
      }),
    );
  });

  it('forbids another developer from starting a request assigned to someone else', async () => {
    const otherDev = {
      id: 'dev-2',
      email: 'dev2@yourparts.com',
      role: Role.DEVELOPER,
      departmentId: 'dept-1',
      sessionId: 'sess-dev2',
    };
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_IMPLEMENT,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PLANNED,
      assignedDeveloperId: 'dev-1',
    });

    await expect(
      deliveryService.startDevelopment('req-1', otherDev),
    ).rejects.toThrow(ForbiddenException);
  });

  it('completes development with code review confirmed, moves to IN_QA, and notifies QA', async () => {
    const devUser = {
      id: 'dev-1',
      email: 'dev@yourparts.com',
      role: Role.DEVELOPER,
      departmentId: 'dept-1',
      sessionId: 'sess-dev',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.IN_PROGRESS,
      assignedDeveloperId: 'dev-1',
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      status: RequestStatus.IN_QA,
      implementationCompleted: true,
      codeReviewCompleted: true,
    });

    const result = await deliveryService.completeDevelopment('req-1', devUser, {
      implementationCompleted: true,
      codeReviewCompleted: true,
      implementationNotes: 'Fixed VAT rounding',
      pullRequestUrl: 'https://github.com/org/repo/pull/42',
    });

    expect(result.request.status).toBe(RequestStatus.IN_QA);
    expect(mailService.sendNotificationEmail).toHaveBeenCalledWith(
      ['qa@yourparts.com'],
      expect.stringContaining('DEF-00001'),
      expect.stringContaining('QA queue'),
    );
  });

  it('blocks QA handover if code review is not completed', async () => {
    const devUser = {
      id: 'dev-1',
      email: 'dev@yourparts.com',
      role: Role.DEVELOPER,
      departmentId: 'dept-1',
      sessionId: 'sess-dev',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.IN_PROGRESS,
      assignedDeveloperId: 'dev-1',
    });

    await expect(
      deliveryService.completeDevelopment('req-1', devUser, {
        implementationCompleted: true,
        codeReviewCompleted: false,
      }),
    ).rejects.toThrow(BadRequestException);
  });

  // ------------------------------------------------------------
  // MARK: QA Management
  // ------------------------------------------------------------
  it('lists QA queue with acceptance criteria, reproduction steps, and evidence URLs', async () => {
    repository.findQaQueuePaginated.mockResolvedValue({
      items: [
        {
          id: 'req-1',
          trackingId: 'DEF-00001',
          status: RequestStatus.IN_QA,
          acceptanceCriteria: '- VAT calculated once',
          stepsToReproduce: '1. Open invoice',
          attachments: [{ id: 'att-1', originalName: 'screen.png' }],
          qaResults: [],
        },
      ],
      meta: { total: 1, page: 1, limit: 20, totalPages: 1 },
    });

    const result = await queriesService.findQaQueue({});

    expect(result.items).toHaveLength(1);
    expect(result.items[0].attachments[0].downloadUrl).toBe(
      '/requests/req-1/attachments/att-1',
    );
  });

  it('passes QA verification, records result, moves to PENDING_UAT, and notifies requester', async () => {
    const qaUser = {
      id: 'qa-1',
      email: 'qa@yourparts.com',
      role: Role.QA_ENGINEER,
      departmentId: 'dept-1',
      sessionId: 'sess-qa',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.IN_QA,
      requester: { email: 'emp@yourparts.com' },
    });
    repository.recordQaResultAndUpdateRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      status: RequestStatus.PENDING_UAT,
      qaResults: [{ id: 'qa-res-1', status: QaResultStatus.PASSED }],
    });

    const result = await deliveryService.passQaVerification('req-1', qaUser, {
      acceptanceCriteriaVerified: true,
      regressionTestingCompleted: true,
      notes: 'All checks passed on staging',
    });

    expect(result.request.status).toBe(RequestStatus.PENDING_UAT);
    expect(repository.recordQaResultAndUpdateRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        testedById: 'qa-1',
        status: QaResultStatus.PASSED,
        acceptanceCriteriaVerified: true,
        regressionTestingCompleted: true,
      }),
      expect.objectContaining({
        status: RequestStatus.PENDING_UAT,
        currentOwnerId: 'user-1',
      }),
      expect.objectContaining({
        actorId: 'qa-1',
        action: RequestHistoryAction.QA_PASS,
        fromStatus: RequestStatus.IN_QA,
      }),
    );
    expect(mailService.sendNotificationEmail).toHaveBeenCalledWith(
      'emp@yourparts.com',
      expect.stringContaining('DEF-00001'),
      expect.stringContaining('Pending UAT'),
    );
  });

  it('blocks QA pass if regression testing is not completed', async () => {
    const qaUser = {
      id: 'qa-1',
      email: 'qa@yourparts.com',
      role: Role.QA_ENGINEER,
      departmentId: 'dept-1',
      sessionId: 'sess-qa',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.IN_QA,
    });

    await expect(
      deliveryService.passQaVerification('req-1', qaUser, {
        acceptanceCriteriaVerified: true,
        regressionTestingCompleted: false,
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('fails QA verification, appends failure result, returns request to IN_PROGRESS, and notifies developer', async () => {
    const qaUser = {
      id: 'qa-1',
      email: 'qa@yourparts.com',
      role: Role.QA_ENGINEER,
      departmentId: 'dept-1',
      sessionId: 'sess-qa',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.IN_QA,
      assignedDeveloperId: 'dev-1',
      assignedDeveloper: { email: 'dev@yourparts.com' },
    });
    repository.recordQaResultAndUpdateRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      status: RequestStatus.IN_PROGRESS,
      qaResults: [{ id: 'qa-res-2', status: QaResultStatus.FAILED }],
    });

    const result = await deliveryService.failQaVerification('req-1', qaUser, {
      failureDetails: 'Rounding still off by 0.01 on credit memos',
      notes: 'Tested on build #412',
    });

    expect(result.request.status).toBe(RequestStatus.IN_PROGRESS);
    expect(repository.recordQaResultAndUpdateRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        testedById: 'qa-1',
        status: QaResultStatus.FAILED,
        failureDetails: 'Rounding still off by 0.01 on credit memos',
      }),
      expect.objectContaining({
        status: RequestStatus.IN_PROGRESS,
        currentOwnerId: 'dev-1',
        implementationCompleted: false,
        codeReviewCompleted: false,
      }),
      expect.objectContaining({
        actorId: 'qa-1',
        action: RequestHistoryAction.QA_FAIL,
        fromStatus: RequestStatus.IN_QA,
      }),
    );
    expect(mailService.sendNotificationEmail).toHaveBeenCalledWith(
      'dev@yourparts.com',
      expect.stringContaining('failed QA'),
      expect.stringContaining('Rounding still off by 0.01'),
    );
  });

  // ------------------------------------------------------------
  // MARK: Business UAT
  // ------------------------------------------------------------
  it('scopes Pending UAT queue to requester own requests', async () => {
    repository.findUatQueuePaginated.mockResolvedValue({
      items: [],
      meta: { total: 0, page: 1, limit: 20, totalPages: 0 },
    });

    await queriesService.findUatQueue(requesterUser, {});

    expect(repository.findUatQueuePaginated).toHaveBeenCalledWith(
      expect.objectContaining({
        status: RequestStatus.PENDING_UAT,
        requesterId: 'user-1',
      }),
      1,
      20,
    );
  });

  it('allows requester to approve UAT and moves request to READY_FOR_RELEASE', async () => {
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PENDING_UAT,
    });
    repository.recordUatResultAndUpdateRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      status: RequestStatus.READY_FOR_RELEASE,
      uatResults: [{ id: 'uat-1', status: UatResultStatus.APPROVED }],
    });

    const result = await deliveryService.approveUat('req-1', requesterUser, {
      feedback: 'Looks great on staging',
    });

    expect(result.request.status).toBe(RequestStatus.READY_FOR_RELEASE);
    expect(repository.recordUatResultAndUpdateRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        decidedById: 'user-1',
        status: UatResultStatus.APPROVED,
        feedback: 'Looks great on staging',
      }),
      expect.objectContaining({
        status: RequestStatus.READY_FOR_RELEASE,
        uatApprovedById: 'user-1',
        currentOwnerId: null,
      }),
      expect.objectContaining({
        actorId: 'user-1',
        action: RequestHistoryAction.UAT_APPROVE,
        fromStatus: RequestStatus.PENDING_UAT,
      }),
    );
    expect(mailService.sendNotificationEmail).toHaveBeenCalled();
  });

  it('forbids unauthorized users from performing UAT actions', async () => {
    const otherUser = {
      id: 'user-99',
      email: 'other@yourparts.com',
      role: Role.REQUESTER,
      departmentId: 'dept-2',
      sessionId: 'sess-99',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PENDING_UAT,
    });

    await expect(
      deliveryService.approveUat('req-1', otherUser, {}),
    ).rejects.toThrow(ForbiddenException);
  });

  it('allows authorized HOD delegate to reject UAT, preserve previous results, and return to IN_PROGRESS', async () => {
    const delegateUser = {
      id: 'del-1',
      email: 'delegate@yourparts.com',
      role: Role.HOD_DELEGATE,
      departmentId: 'dept-1',
      sessionId: 'sess-del',
    };
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_DEPARTMENT,
      Permission.REQUESTS_UAT,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PENDING_UAT,
      assignedDeveloperId: 'dev-1',
      assignedDeveloper: { email: 'dev@yourparts.com' },
    });
    repository.recordUatResultAndUpdateRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      status: RequestStatus.IN_PROGRESS,
      uatResults: [{ id: 'uat-2', status: UatResultStatus.REJECTED }],
    });

    const result = await deliveryService.rejectUat('req-1', delegateUser, {
      feedback: 'Missing VAT breakdown column in export',
    });

    expect(result.request.status).toBe(RequestStatus.IN_PROGRESS);
    expect(repository.recordUatResultAndUpdateRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        decidedById: 'del-1',
        status: UatResultStatus.REJECTED,
        feedback: 'Missing VAT breakdown column in export',
      }),
      expect.objectContaining({
        status: RequestStatus.IN_PROGRESS,
        currentOwnerId: 'dev-1',
        implementationCompleted: false,
        codeReviewCompleted: false,
      }),
      expect.objectContaining({
        actorId: 'del-1',
        action: RequestHistoryAction.UAT_REJECT,
        fromStatus: RequestStatus.PENDING_UAT,
      }),
    );
    expect(mailService.sendNotificationEmail).toHaveBeenCalledWith(
      'dev@yourparts.com',
      expect.stringContaining('rejected in Business UAT'),
      expect.stringContaining('Missing VAT breakdown column'),
    );
  });

  // ------------------------------------------------------------
  // MARK: Release & Closure
  // ------------------------------------------------------------
  it('authorizes production release when READY_FOR_RELEASE with passed QA and approved UAT', async () => {
    const techHod = {
      id: 'tech-hod-1',
      email: 'tech.hod@yourparts.com',
      role: Role.TECH_HOD,
      departmentId: 'dept-1',
      sessionId: 'sess-th',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.READY_FOR_RELEASE,
      qaResults: [{ id: 'qa-1', status: QaResultStatus.PASSED }],
      uatResults: [{ id: 'uat-1', status: UatResultStatus.APPROVED }],
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      status: RequestStatus.READY_FOR_RELEASE,
      releaseApprovedAt: new Date(),
    });

    const result = await deliveryService.approveRelease('req-1', techHod, {
      notes: 'Approved for Thursday window',
    });

    expect(result.request.releaseApprovedAt).toBeTruthy();
    expect(repository.transitionRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        releaseApprovedById: 'tech-hod-1',
        releaseApprovalNotes: 'Approved for Thursday window',
      }),
      expect.objectContaining({
        actorId: 'tech-hod-1',
        action: RequestHistoryAction.APPROVE_RELEASE,
      }),
    );
  });

  it('blocks production release approval when QA verification has not passed', async () => {
    const techHod = {
      id: 'tech-hod-1',
      email: 'tech.hod@yourparts.com',
      role: Role.TECH_HOD,
      departmentId: 'dept-1',
      sessionId: 'sess-th',
    };
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.READY_FOR_RELEASE,
      qaResults: [{ id: 'qa-1', status: QaResultStatus.FAILED }],
      uatResults: [{ id: 'uat-1', status: UatResultStatus.APPROVED }],
    });

    await expect(
      deliveryService.approveRelease('req-1', techHod, {}),
    ).rejects.toThrow(BadRequestException);
  });

  it('records production release when authorized, moves to RELEASED, and notifies requester', async () => {
    const emUser = {
      id: 'em-1',
      email: 'em@yourparts.com',
      role: Role.ENGINEERING_MANAGER,
      departmentId: 'dept-1',
      sessionId: 'sess-em',
    };
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_ASSESS_TECHNICAL,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.READY_FOR_RELEASE,
      releaseApprovedAt: new Date(),
      requester: { email: 'emp@yourparts.com' },
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      status: RequestStatus.RELEASED,
      releaseVersion: 'v2.14.0',
      releasedAt: new Date('2026-12-20T22:00:00.000Z'),
    });

    const result = await deliveryService.recordRelease('req-1', emUser, {
      releaseVersion: 'v2.14.0',
      deploymentDate: '2026-12-20T22:00:00.000Z',
      releaseNotes: 'Zero-downtime deployment',
    });

    expect(result.request.status).toBe(RequestStatus.RELEASED);
    expect(result.request.releaseVersion).toBe('v2.14.0');
    expect(mailService.sendNotificationEmail).toHaveBeenCalledWith(
      'emp@yourparts.com',
      expect.stringContaining('v2.14.0'),
      expect.stringContaining('v2.14.0'),
    );
  });

  it('blocks recording production release if release is not authorized', async () => {
    const emUser = {
      id: 'em-1',
      email: 'em@yourparts.com',
      role: Role.ENGINEERING_MANAGER,
      departmentId: 'dept-1',
      sessionId: 'sess-em',
    };
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_ASSESS_TECHNICAL,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.READY_FOR_RELEASE,
      releaseApprovedAt: null,
    });

    await expect(
      deliveryService.recordRelease('req-1', emUser, { releaseVersion: 'v2.14.0' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('verifies production and closes a RELEASED request while preserving history', async () => {
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.RELEASED,
      releaseVersion: 'v2.14.0',
      releasedAt: new Date('2026-12-20T22:00:00.000Z'),
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      status: RequestStatus.CLOSED,
      productionVerified: true,
    });

    const result = await deliveryService.closeRequest('req-1', requesterUser, {
      productionVerified: true,
      productionVerificationNotes: 'Confirmed on live invoice #INV-98210',
    });

    expect(result.request.status).toBe(RequestStatus.CLOSED);
    expect(repository.transitionRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({
        status: RequestStatus.CLOSED,
        productionVerified: true,
        closedById: 'user-1',
        currentOwnerId: null,
      }),
      expect.objectContaining({
        actorId: 'user-1',
        action: RequestHistoryAction.CLOSE,
      }),
    );
  });

  it('blocks closing a request before production verification is completed', async () => {
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.RELEASED,
      releaseVersion: 'v2.14.0',
      releasedAt: new Date('2026-12-20T22:00:00.000Z'),
    });

    await expect(
      deliveryService.closeRequest('req-1', requesterUser, {
        productionVerified: false,
      }),
    ).rejects.toThrow(BadRequestException);
  });

  // ------------------------------------------------------------
  // MARK: Dashboards & Request History
  // ------------------------------------------------------------
  it('returns personal request stats grouped by status for requester dashboard', async () => {
    repository.getDashboardStats.mockResolvedValue({
      total: 3,
      byStatus: [{ status: RequestStatus.DRAFT, count: 1 }],
      byType: [{ type: RequestType.DEFECT, count: 3 }],
      byBusinessImpact: [{ businessImpact: BusinessImpact.HIGH, count: 3 }],
    });

    const result = await queriesService.getRequesterDashboard(requesterUser);

    expect(result.total).toBe(3);
    expect(repository.getDashboardStats).toHaveBeenCalledWith({
      requesterId: 'user-1',
    });
  });

  it('returns department stats and pending approvals for HOD dashboard', async () => {
    repository.getDashboardStats.mockResolvedValue({
      total: 5,
      byStatus: [{ status: RequestStatus.PENDING_HOD_APPROVAL, count: 2 }],
      byType: [],
      byBusinessImpact: [],
    });
    repository.findManyPaginated.mockResolvedValue({
      items: [{ id: 'req-1' }, { id: 'req-2' }],
      meta: { total: 2, page: 1, limit: 10, totalPages: 1 },
    });

    const result = await queriesService.getDepartmentDashboard(hodUser);

    expect(result.total).toBe(5);
    expect(result.pendingApprovalsCount).toBe(2);
    expect(result.pendingApprovals).toHaveLength(2);
  });

  it('returns full pipeline breakdown for Technology dashboard', async () => {
    repository.getDashboardStats.mockResolvedValue({
      total: 10,
      byStatus: [],
      byType: [],
      byBusinessImpact: [],
    });
    repository.getPipelineBreakdown.mockResolvedValue({
      byDepartment: [
        { departmentId: 'dept-1', departmentName: 'Finance', count: 10 },
      ],
      byGearModule: [
        { gearModuleId: 'mod-1', gearModuleName: 'Sales', count: 10 },
      ],
    });

    const result = await queriesService.getPipelineDashboard();

    expect(result.total).toBe(10);
    expect(result.byDepartment).toHaveLength(1);
    expect(result.byGearModule).toHaveLength(1);
  });

  it('returns chronological request history for authorized viewers', async () => {
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      trackingId: 'DEF-00001',
      status: RequestStatus.CLOSED,
    });
    repository.findHistoryByRequestId.mockResolvedValue([
      {
        id: 'hist-1',
        action: 'SUBMIT',
        fromStatus: RequestStatus.DRAFT,
        toStatus: RequestStatus.PENDING_HOD_APPROVAL,
        comment: null,
        createdAt: new Date(),
      },
    ]);

    const result = await queriesService.getRequestHistory('req-1', requesterUser);

    expect(result.trackingId).toBe('DEF-00001');
    expect(result.history).toHaveLength(1);
  });

  it('allows Product Owner to perform Business UAT (Stage 09: Requester / HOD delegate + Product)', async () => {
    const poUser = {
      id: 'po-1',
      email: 'po@yourparts.com',
      role: Role.PRODUCT_OWNER,
      departmentId: 'dept-99',
      sessionId: 'sess-po',
    };
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_TRIAGE_PRODUCT,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      status: RequestStatus.PENDING_UAT,
    });
    repository.recordUatResultAndUpdateRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00001',
      title: 'VAT miscalculation',
      status: RequestStatus.READY_FOR_RELEASE,
      uatResults: [{ id: 'uat-po-1', status: UatResultStatus.APPROVED }],
    });

    const result = await deliveryService.approveUat('req-1', poUser, {
      feedback: 'Validated with stakeholder',
    });

    expect(result.request.status).toBe(RequestStatus.READY_FOR_RELEASE);
    expect(repository.recordUatResultAndUpdateRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({ status: UatResultStatus.APPROVED }),
      expect.objectContaining({ status: RequestStatus.READY_FOR_RELEASE }),
      expect.objectContaining({
        actorId: poUser.id,
        action: RequestHistoryAction.UAT_APPROVE,
        fromStatus: RequestStatus.PENDING_UAT,
      }),
    );
  });

  it('allows QA Engineer to decline a DEFECT during IN_QA with DEFECT_DECLINE reason and records history', async () => {
    const qaUser = {
      id: 'qa-1',
      email: 'qa@yourparts.com',
      role: Role.QA_ENGINEER,
      departmentId: 'dept-99',
      sessionId: 'sess-qa',
    };
    permissionsService.getPermissionsForRole.mockResolvedValue([
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_TEST,
    ]);
    repository.findById.mockResolvedValue({
      ...completeDefectDraft,
      type: RequestType.DEFECT,
      trackingId: 'DEF-00009',
      status: RequestStatus.IN_QA,
      requester: { id: requesterUser.id, email: requesterUser.email },
    });
    repository.findActiveReasonByIdAndType.mockResolvedValue({
      id: 'reason-def-1',
      label: 'Working as designed',
      type: 'DEFECT_DECLINE',
    });
    repository.transitionRequest.mockResolvedValue({
      id: 'req-1',
      trackingId: 'DEF-00009',
      title: 'VAT miscalculation',
      type: RequestType.DEFECT,
      businessImpact: BusinessImpact.HIGH,
      requesterId: requesterUser.id,
      currentOwnerId: requesterUser.id,
      approvingHodId: 'hod-1',
      status: RequestStatus.DEFECT_DECLINED,
    });

    const result = await intakeService.decline('req-1', qaUser, {
      reasonId: 'reason-def-1',
      comment: 'Confirmed expected tax behavior',
    });

    expect(result.request.status).toBe(RequestStatus.DEFECT_DECLINED);
    expect(repository.transitionRequest).toHaveBeenCalledWith(
      'req-1',
      expect.objectContaining({ status: RequestStatus.DEFECT_DECLINED }),
      expect.objectContaining({
        actorId: qaUser.id,
        action: RequestHistoryAction.DECLINE,
        fromStatus: RequestStatus.IN_QA,
      }),
    );
  });
});
