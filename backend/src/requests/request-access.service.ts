import { ForbiddenException, Injectable } from '@nestjs/common';
import { RequestStatus } from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { EDITABLE_STATUSES } from './requests.constants.js';
import { RequestsRepository } from './requests.repository.js';

/** Per-request view and edit rules shared by every request-scoped service. */
@Injectable()
export class RequestAccessService {
  constructor(
    private readonly requestsRepository: RequestsRepository,
    private readonly i18n: I18nService,
  ) {}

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
}
