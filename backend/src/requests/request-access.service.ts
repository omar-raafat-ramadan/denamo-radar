import { ForbiddenException, Injectable } from '@nestjs/common';
import { RequestStatus } from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { PermissionsService } from '../auth/permissions/permissions.service.js';
import { EDITABLE_STATUSES } from './requests.constants.js';
import { RequestsRepository } from './requests.repository.js';

/** Per-request authorization and scoping rules shared by every request service. */
@Injectable()
export class RequestAccessService {
  constructor(
    private readonly requestsRepository: RequestsRepository,
    private readonly permissionsService: PermissionsService,
    private readonly i18n: I18nService,
  ) {}

  async getEffectivePermissions(
    user: AuthenticatedUser,
  ): Promise<Permission[]> {
    if (typeof this.permissionsService.getPermissionsForUser === 'function') {
      return this.permissionsService.getPermissionsForUser(user.id, user.role);
    }
    return this.permissionsService.getPermissionsForRole(user.role);
  }

  assertCanEdit(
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

  async resolveAccessibleDepartmentIds(
    user: AuthenticatedUser,
  ): Promise<string[]> {
    const headedIds =
      await this.requestsRepository.findHodAssignedDepartmentIds(user.id);
    if (headedIds.length > 0) return headedIds;
    return [user.departmentId];
  }

  assertCanView(
    request: {
      requesterId: string;
      departmentId: string;
      status: RequestStatus;
    },
    user: AuthenticatedUser,
    permissions: Permission[],
    assignedDepartmentIds: string[],
  ): void {
    if (request.requesterId === user.id) return;

    // Drafts are strictly private to the requester
    if (request.status === RequestStatus.DRAFT) {
      throw new ForbiddenException(this.i18n.t('errors.requestAccessDenied'));
    }

    if (permissions.includes(Permission.REQUESTS_READ_ALL)) return;

    if (
      permissions.includes(Permission.REQUESTS_READ_DEPARTMENT) &&
      assignedDepartmentIds.includes(request.departmentId)
    ) {
      return;
    }

    throw new ForbiddenException(this.i18n.t('errors.requestAccessDenied'));
  }

  async assertCanPerformHodDecision(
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

  async assertAssignedDeveloperOrManager(
    assignedDeveloperId: string | null,
    user: AuthenticatedUser,
  ): Promise<void> {
    if (!assignedDeveloperId || assignedDeveloperId === user.id) {
      return;
    }

    const permissions = await this.getEffectivePermissions(user);
    if (!permissions.includes(Permission.REQUESTS_ASSESS_TECHNICAL)) {
      throw new ForbiddenException(this.i18n.t('errors.notAssignedDeveloper'));
    }
  }

  async assertCanPerformUat(
    request: {
      requesterId: string;
      departmentId: string;
      approvingHodId: string | null;
    },
    user: AuthenticatedUser,
  ): Promise<void> {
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

    const departmentIds = await this.resolveAccessibleDepartmentIds(user);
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
}
