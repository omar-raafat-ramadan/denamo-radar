import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, RequestStatus, RequestType } from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { QueryRequestsDto } from './dto/query-requests.dto.js';
import { RequestAccessService } from './request-access.service.js';
import { RequestsRepository } from './requests.repository.js';
import { computeAvailableActions } from './requests.validator.js';

/** Read-only request lists, queues, details, history, and dashboard queries. */
@Injectable()
export class RequestQueriesService {
  constructor(
    private readonly requestsRepository: RequestsRepository,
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
  // MARK: Request Lists & Queues
  // ------------------------------------------------------------
  async findMine(user: AuthenticatedUser, query: QueryRequestsDto) {
    const where = this.buildFilterWhere(query, { requesterId: user.id });
    return this.requestsRepository.findManyPaginated(
      where,
      query.page ?? 1,
      query.limit ?? 20,
    );
  }

  async findAll(user: AuthenticatedUser, query: QueryRequestsDto) {
    const permissions = await this.access.getEffectivePermissions(user);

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

  async findUatQueue(user: AuthenticatedUser, query: QueryRequestsDto) {
    const permissions = await this.access.getEffectivePermissions(user);
    const where = this.buildFilterWhere(query, {});
    where.status = RequestStatus.PENDING_UAT;

    if (!permissions.includes(Permission.REQUESTS_READ_ALL)) {
      if (
        permissions.includes(Permission.REQUESTS_UAT) ||
        permissions.includes(Permission.REQUESTS_APPROVE_BUSINESS)
      ) {
        const departmentIds =
          await this.access.resolveAccessibleDepartmentIds(user);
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
  // MARK: Request Details & History
  // ------------------------------------------------------------
  async findOne(id: string, user: AuthenticatedUser) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    const permissions = await this.access.getEffectivePermissions(user);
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

  async getRequestHistory(id: string, user: AuthenticatedUser) {
    const request = await this.requestsRepository.findById(id);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    const permissions = await this.access.getEffectivePermissions(user);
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

  // ------------------------------------------------------------
  // MARK: Dashboards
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

  // ------------------------------------------------------------
  // MARK: Filter Builder
  // ------------------------------------------------------------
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
