import { Injectable } from '@nestjs/common';
import { Prisma, ReasonType, RequestStatus, RequestType, Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import type { RequestHistoryInput } from './requests.constants.js';

// ------------------------------------------------------------
// MARK: Select Shapes
// ------------------------------------------------------------
const USER_SUMMARY_SELECT = {
  id: true,
  name: true,
  email: true,
  role: true,
} as const;

export const REQUEST_LIST_SELECT = {
  id: true,
  trackingId: true,
  type: true,
  status: true,
  title: true,
  businessImpact: true,
  technicalSeverity: true,
  priority: true,
  developmentPlanType: true,
  sprintName: true,
  assignedDeveloper: { select: USER_SUMMARY_SELECT },
  gearModule: {
    select: {
      id: true,
      name: true,
      isOther: true,
    },
  },
  gearModuleOther: true,
  requester: { select: USER_SUMMARY_SELECT },
  department: { select: { id: true, name: true } },
  currentOwner: { select: USER_SUMMARY_SELECT },
  _count: { select: { attachments: true } },
  hodApprovedAt: true,
  releaseApprovedAt: true,
  submittedAt: true,
  createdAt: true,
  updatedAt: true,
} as const;

export const REQUEST_DETAIL_SELECT = {
  id: true,
  trackingId: true,
  type: true,
  status: true,
  requesterId: true,
  departmentId: true,
  approvingHodId: true,
  currentOwnerId: true,
  requester: { select: USER_SUMMARY_SELECT },
  department: { select: { id: true, name: true, hodId: true } },
  approvingHod: { select: USER_SUMMARY_SELECT },
  currentOwner: { select: USER_SUMMARY_SELECT },
  hodDecisionBy: { select: USER_SUMMARY_SELECT },
  hodDecisionAt: true,
  triagedBy: { select: USER_SUMMARY_SELECT },
  triagedAt: true,
  assignedTeam: true,
  triageNotes: true,
  isReproducible: true,
  reproducibilityNotes: true,
  technicalImpact: true,
  technicalRisks: true,
  technicalDependencies: true,
  estimatedEffort: true,
  assessedBy: { select: USER_SUMMARY_SELECT },
  assessedAt: true,
  priority: true,
  prioritizationDecision: true,
  prioritizedBy: { select: USER_SUMMARY_SELECT },
  prioritizedAt: true,
  deferralReason: true,
  finalizedSpecification: true,
  acceptanceCriteria: true,
  readinessDependencies: true,
  definitionOfReadyConfirmed: true,
  stakeholdersConsulted: true,
  plannedBy: { select: USER_SUMMARY_SELECT },
  plannedAt: true,
  developmentPlanType: true,
  sprintName: true,
  targetStartDate: true,
  targetCompletionDate: true,
  developmentNotes: true,
  assignedDeveloperId: true,
  assignedDeveloper: { select: USER_SUMMARY_SELECT },
  scheduledBy: { select: USER_SUMMARY_SELECT },
  scheduledAt: true,
  developmentStartedAt: true,
  implementationCompleted: true,
  implementationNotes: true,
  pullRequestUrl: true,
  codeReviewCompleted: true,
  codeReviewNotes: true,
  developmentCompletedAt: true,
  uatApprovedBy: { select: USER_SUMMARY_SELECT },
  uatApprovedAt: true,
  gearModuleId: true,
  gearModule: {
    select: {
      id: true,
      name: true,
      isOther: true,
    },
  },
  gearModuleOther: true,
  title: true,
  businessImpact: true,
  technicalSeverity: true,
  relatedRecordId: true,
  additionalNotes: true,
  affectedScreen: true,
  stepsToReproduce: true,
  actualResult: true,
  expectedResult: true,
  issueFrequency: true,
  whoIsAffected: true,
  deviceBrowser: true,
  workaroundAvailable: true,
  workaroundDescription: true,
  currentProcessPainPoint: true,
  requestedFunctionality: true,
  expectedBusinessOutcome: true,
  affectedDepartments: true,
  affectedDepartmentsOther: true,
  preferredDeliveryDate: true,
  businessDeadlineReason: true,
  decisionReason: {
    select: {
      id: true,
      label: true,
      type: true,
    },
  },
  decisionComment: true,
  releaseVersion: true,
  releaseNotes: true,
  releasedAt: true,
  releaseApprovedBy: { select: USER_SUMMARY_SELECT },
  releaseApprovedAt: true,
  releaseApprovalNotes: true,
  releasedBy: { select: USER_SUMMARY_SELECT },
  productionVerified: true,
  productionVerificationNotes: true,
  closedBy: { select: USER_SUMMARY_SELECT },
  closedAt: true,
  submittedAt: true,
  hodApprovedAt: true,
  createdAt: true,
  updatedAt: true,
  attachments: {
    orderBy: { createdAt: 'asc' as const },
    select: {
      id: true,
      originalName: true,
      mimeType: true,
      size: true,
      uploadedBy: { select: USER_SUMMARY_SELECT },
      createdAt: true,
    },
  },
  qaResults: {
    orderBy: { createdAt: 'asc' as const },
    select: {
      id: true,
      status: true,
      acceptanceCriteriaVerified: true,
      regressionTestingCompleted: true,
      notes: true,
      failureDetails: true,
      testedBy: { select: USER_SUMMARY_SELECT },
      createdAt: true,
    },
  },
  uatResults: {
    orderBy: { createdAt: 'asc' as const },
    select: {
      id: true,
      status: true,
      feedback: true,
      decidedBy: { select: USER_SUMMARY_SELECT },
      createdAt: true,
    },
  },
} as const;

export const REQUEST_QA_QUEUE_SELECT = {
  ...REQUEST_LIST_SELECT,
  finalizedSpecification: true,
  acceptanceCriteria: true,
  implementationNotes: true,
  pullRequestUrl: true,
  affectedScreen: true,
  stepsToReproduce: true,
  actualResult: true,
  expectedResult: true,
  attachments: {
    orderBy: { createdAt: 'asc' as const },
    select: {
      id: true,
      originalName: true,
      mimeType: true,
      size: true,
      createdAt: true,
    },
  },
  qaResults: {
    orderBy: { createdAt: 'asc' as const },
    select: {
      id: true,
      status: true,
      acceptanceCriteriaVerified: true,
      regressionTestingCompleted: true,
      notes: true,
      failureDetails: true,
      testedBy: { select: USER_SUMMARY_SELECT },
      createdAt: true,
    },
  },
} as const;

export const REQUEST_UAT_QUEUE_SELECT = {
  ...REQUEST_LIST_SELECT,
  currentProcessPainPoint: true,
  requestedFunctionality: true,
  expectedBusinessOutcome: true,
  affectedScreen: true,
  expectedResult: true,
  additionalNotes: true,
  finalizedSpecification: true,
  acceptanceCriteria: true,
  implementationNotes: true,
  pullRequestUrl: true,
  developmentCompletedAt: true,
  uatApprovedBy: { select: USER_SUMMARY_SELECT },
  uatApprovedAt: true,
  uatResults: {
    orderBy: { createdAt: 'asc' as const },
    select: {
      id: true,
      status: true,
      feedback: true,
      decidedBy: { select: USER_SUMMARY_SELECT },
      createdAt: true,
    },
  },
} as const;

@Injectable()
export class RequestsRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ------------------------------------------------------------
  // MARK: Requester & Master Data Lookups
  // ------------------------------------------------------------
  findRequesterContext(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        departmentId: true,
        department: {
          select: {
            id: true,
            name: true,
            hodId: true,
            hod: { select: USER_SUMMARY_SELECT },
          },
        },
      },
    });
  }

  findGearModuleById(id: string) {
    return this.prisma.gearModule.findUnique({
      where: { id },
      select: { id: true, name: true, isOther: true, isActive: true },
    });
  }

  findHodAssignedDepartmentIds(userId: string) {
    return this.prisma.department
      .findMany({
        where: { hodId: userId },
        select: { id: true },
      })
      .then((depts) => depts.map((d) => d.id));
  }

  findActiveReasonByIdAndType(id: string, type: ReasonType) {
    return this.prisma.reason.findFirst({
      where: { id, type, isActive: true },
      select: { id: true, label: true, type: true },
    });
  }

  findTechReviewerEmails() {
    return this.prisma.user
      .findMany({
        where: {
          isActive: true,
          role: {
            in: [Role.PRODUCT_OWNER, Role.TECH_HOD, Role.ENGINEERING_MANAGER],
          },
        },
        select: { email: true },
      })
      .then((users) => users.map((u) => u.email));
  }

  findUserIdsByRoles(roles: Role[]) {
    return this.prisma.user
      .findMany({
        where: {
          isActive: true,
          role: { in: roles },
        },
        select: { id: true },
      })
      .then((users) => users.map((u) => u.id));
  }

  findActiveDeveloperById(id: string) {
    return this.prisma.user.findFirst({
      where: {
        id,
        isActive: true,
        role: { in: [Role.DEVELOPER, Role.ENGINEERING_MANAGER, Role.ADMIN] },
      },
      select: USER_SUMMARY_SELECT,
    });
  }

  findQaEngineerEmails() {
    return this.prisma.user
      .findMany({
        where: {
          isActive: true,
          role: Role.QA_ENGINEER,
        },
        select: { email: true },
      })
      .then((users) => users.map((u) => u.email));
  }

  // ------------------------------------------------------------
  // MARK: Create & Submit Request (Atomic Tracking ID)
  // ------------------------------------------------------------
  createDraft(data: Prisma.RequestUncheckedCreateInput) {
    return this.prisma.request.create({
      data,
      select: REQUEST_DETAIL_SELECT,
    });
  }

  async createAndSubmit(
    type: RequestType,
    data: Omit<Prisma.RequestUncheckedCreateInput, 'trackingId' | 'submittedAt'>,
    history: RequestHistoryInput,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const trackingId = await this.nextTrackingId(tx, type);

      const created = await tx.request.create({
        data: {
          ...data,
          trackingId,
          submittedAt: new Date(),
        },
        select: REQUEST_DETAIL_SELECT,
      });

      await this.createHistoryEntry(tx, created.id, created.status, history);
      return created;
    });
  }

  async submitDraft(
    id: string,
    type: RequestType,
    status: RequestStatus,
    currentOwnerId: string | null,
    history: RequestHistoryInput,
    approvingHodId?: string | null,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const trackingId = await this.nextTrackingId(tx, type);

      const submitted = await tx.request.update({
        where: { id },
        data: {
          trackingId,
          status,
          currentOwnerId,
          ...(approvingHodId !== undefined ? { approvingHodId } : {}),
          submittedAt: new Date(),
        },
        select: REQUEST_DETAIL_SELECT,
      });

      await this.createHistoryEntry(tx, id, status, history);
      return submitted;
    });
  }

  // ------------------------------------------------------------
  // MARK: Find Requests
  // ------------------------------------------------------------
  async findManyPaginated(
    where: Prisma.RequestWhereInput,
    page: number,
    limit: number,
  ) {
    const skip = (page - 1) * limit;
    const [items, total] = await this.prisma.$transaction([
      this.prisma.request.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        select: REQUEST_LIST_SELECT,
      }),
      this.prisma.request.count({ where }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findQaQueuePaginated(
    where: Prisma.RequestWhereInput,
    page: number,
    limit: number,
  ) {
    const skip = (page - 1) * limit;
    const [items, total] = await this.prisma.$transaction([
      this.prisma.request.findMany({
        where,
        orderBy: { developmentCompletedAt: 'asc' },
        skip,
        take: limit,
        select: REQUEST_QA_QUEUE_SELECT,
      }),
      this.prisma.request.count({ where }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async recordQaResultAndUpdateRequest(
    requestId: string,
    qaResultData: Omit<Prisma.QaTestResultUncheckedCreateInput, 'requestId'>,
    requestUpdateData: Prisma.RequestUncheckedUpdateInput & { status: RequestStatus },
    history: RequestHistoryInput,
  ) {
    return this.prisma.$transaction(async (tx) => {
      await tx.qaTestResult.create({
        data: {
          ...qaResultData,
          requestId,
        },
      });

      await this.createHistoryEntry(tx, requestId, requestUpdateData.status, history);

      return tx.request.update({
        where: { id: requestId },
        data: requestUpdateData,
        select: REQUEST_DETAIL_SELECT,
      });
    });
  }

  async findUatQueuePaginated(
    where: Prisma.RequestWhereInput,
    page: number,
    limit: number,
  ) {
    const skip = (page - 1) * limit;
    const [items, total] = await this.prisma.$transaction([
      this.prisma.request.findMany({
        where,
        orderBy: { updatedAt: 'asc' },
        skip,
        take: limit,
        select: REQUEST_UAT_QUEUE_SELECT,
      }),
      this.prisma.request.count({ where }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async recordUatResultAndUpdateRequest(
    requestId: string,
    uatResultData: Omit<Prisma.UatResultUncheckedCreateInput, 'requestId'>,
    requestUpdateData: Prisma.RequestUncheckedUpdateInput & { status: RequestStatus },
    history: RequestHistoryInput,
  ) {
    return this.prisma.$transaction(async (tx) => {
      await tx.uatResult.create({
        data: {
          ...uatResultData,
          requestId,
        },
      });

      await this.createHistoryEntry(tx, requestId, requestUpdateData.status, history);

      return tx.request.update({
        where: { id: requestId },
        data: requestUpdateData,
        select: REQUEST_DETAIL_SELECT,
      });
    });
  }

  findById(id: string) {
    return this.prisma.request.findUnique({
      where: { id },
      select: REQUEST_DETAIL_SELECT,
    });
  }

  findRawWithAttachments(id: string) {
    return this.prisma.request.findUnique({
      where: { id },
      include: {
        requester: {
          select: { id: true, email: true },
        },
        department: {
          select: {
            id: true,
            name: true,
            hodId: true,
            hod: { select: { id: true, email: true } },
          },
        },
        gearModule: {
          select: { id: true, name: true, isOther: true, isActive: true },
        },
        attachments: {
          select: { id: true, storagePath: true },
        },
      },
    });
  }

  // ------------------------------------------------------------
  // MARK: Update & Delete Request
  // ------------------------------------------------------------
  update(id: string, data: Prisma.RequestUncheckedUpdateInput) {
    return this.prisma.request.update({
      where: { id },
      data,
      select: REQUEST_DETAIL_SELECT,
    });
  }

  /** Applies a status change and writes its history row atomically, so the audit trail can never miss a transition. */
  transitionRequest(
    id: string,
    data: Prisma.RequestUncheckedUpdateInput & { status: RequestStatus },
    history: RequestHistoryInput,
  ) {
    return this.prisma.$transaction(async (tx) => {
      await this.createHistoryEntry(tx, id, data.status, history);

      return tx.request.update({
        where: { id },
        data,
        select: REQUEST_DETAIL_SELECT,
      });
    });
  }

  private async nextTrackingId(
    tx: Prisma.TransactionClient,
    type: RequestType,
  ): Promise<string> {
    const counter = await tx.requestCounter.upsert({
      where: { type },
      update: { lastNumber: { increment: 1 } },
      create: { type, lastNumber: 1 },
    });

    const prefix = type === RequestType.DEFECT ? 'DEF' : 'FEAT';
    return `${prefix}-${String(counter.lastNumber).padStart(5, '0')}`;
  }

  private createHistoryEntry(
    tx: Prisma.TransactionClient,
    requestId: string,
    toStatus: RequestStatus,
    history: RequestHistoryInput,
  ) {
    return tx.requestHistory.create({
      data: {
        requestId,
        actorId: history.actorId,
        action: history.action,
        fromStatus: history.fromStatus,
        toStatus,
        comment: history.comment ?? null,
      },
    });
  }

  delete(id: string) {
    return this.prisma.request.delete({ where: { id } });
  }

  // ------------------------------------------------------------
  // MARK: Attachments
  // ------------------------------------------------------------
  countAttachments(requestId: string) {
    return this.prisma.requestAttachment.count({ where: { requestId } });
  }

  addAttachment(data: Prisma.RequestAttachmentUncheckedCreateInput) {
    return this.prisma.requestAttachment.create({
      data,
      select: {
        id: true,
        requestId: true,
        originalName: true,
        mimeType: true,
        size: true,
        uploadedBy: { select: USER_SUMMARY_SELECT },
        createdAt: true,
      },
    });
  }

  findAttachmentById(requestId: string, attachmentId: string) {
    return this.prisma.requestAttachment.findFirst({
      where: { id: attachmentId, requestId },
    });
  }

  deleteAttachment(attachmentId: string) {
    return this.prisma.requestAttachment.delete({ where: { id: attachmentId } });
  }

  // ------------------------------------------------------------
  // MARK: Request History
  // ------------------------------------------------------------
  findHistoryByRequestId(requestId: string) {
    return this.prisma.requestHistory.findMany({
      where: { requestId },
      orderBy: { createdAt: 'asc' },
      select: {
        id: true,
        action: true,
        fromStatus: true,
        toStatus: true,
        comment: true,
        actor: { select: USER_SUMMARY_SELECT },
        createdAt: true,
      },
    });
  }

  // ------------------------------------------------------------
  // MARK: Dashboard Aggregations
  // ------------------------------------------------------------
  async getDashboardStats(where: Prisma.RequestWhereInput) {
    const [total, byStatus, byType, byBusinessImpact] =
      await this.prisma.$transaction([
        this.prisma.request.count({ where }),
        this.prisma.request.groupBy({
          by: ['status'],
          where,
          orderBy: { status: 'asc' },
          _count: { _all: true },
        }),
        this.prisma.request.groupBy({
          by: ['type'],
          where,
          orderBy: { type: 'asc' },
          _count: { _all: true },
        }),
        this.prisma.request.groupBy({
          by: ['businessImpact'],
          where,
          orderBy: { businessImpact: 'asc' },
          _count: { _all: true },
        }),
      ]);

    return {
      total,
      byStatus: byStatus.map((row) => ({
        status: row.status,
        count: (row._count as { _all: number })._all,
      })),
      byType: byType.map((row) => ({
        type: row.type,
        count: (row._count as { _all: number })._all,
      })),
      byBusinessImpact: byBusinessImpact.map((row) => ({
        businessImpact: row.businessImpact,
        count: (row._count as { _all: number })._all,
      })),
    };
  }

  async getPipelineBreakdown() {
    const [byDepartmentRaw, byModuleRaw, departments, modules] =
      await this.prisma.$transaction([
        this.prisma.request.groupBy({
          by: ['departmentId'],
          orderBy: { departmentId: 'asc' },
          _count: { _all: true },
        }),
        this.prisma.request.groupBy({
          by: ['gearModuleId'],
          orderBy: { gearModuleId: 'asc' },
          _count: { _all: true },
        }),
        this.prisma.department.findMany({ select: { id: true, name: true } }),
        this.prisma.gearModule.findMany({ select: { id: true, name: true } }),
      ]);

    const deptMap = new Map(departments.map((d) => [d.id, d.name]));
    const moduleMap = new Map(modules.map((m) => [m.id, m.name]));

    return {
      byDepartment: byDepartmentRaw.map((row) => ({
        departmentId: row.departmentId,
        departmentName: deptMap.get(row.departmentId) ?? 'Unknown',
        count: (row._count as { _all: number })._all,
      })),
      byGearModule: byModuleRaw.map((row) => ({
        gearModuleId: row.gearModuleId,
        gearModuleName: row.gearModuleId
          ? (moduleMap.get(row.gearModuleId) ?? 'Unknown')
          : 'Unassigned',
        count: (row._count as { _all: number })._all,
      })),
    };
  }

  // ------------------------------------------------------------
  // MARK: Request Comments
  // ------------------------------------------------------------
  findCommentsByRequestId(requestId: string) {
    return this.prisma.requestComment.findMany({
      where: { requestId },
      orderBy: { createdAt: 'asc' },
      select: {
        id: true,
        requestId: true,
        body: true,
        author: { select: USER_SUMMARY_SELECT },
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  createComment(data: { requestId: string; authorId: string; body: string }) {
    return this.prisma.requestComment.create({
      data,
      select: {
        id: true,
        requestId: true,
        body: true,
        author: { select: USER_SUMMARY_SELECT },
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  findCommentById(commentId: string) {
    return this.prisma.requestComment.findUnique({
      where: { id: commentId },
      select: {
        id: true,
        requestId: true,
        authorId: true,
      },
    });
  }

  deleteComment(commentId: string) {
    return this.prisma.requestComment.delete({ where: { id: commentId } });
  }
}
