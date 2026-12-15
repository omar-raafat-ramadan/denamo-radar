'use client';

import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import { Permission } from '@/modules/auth/enums/Permission';
import usePermission from '@/modules/auth/hooks/usePermission';

import { requestsRoutes } from '../routes/requestsRoutes';
import type { PaginatedRequestsResponse } from '../types/RequestsResponse';

export const approvalQueueQueryKey = ['requests', 'approvals'] as const;

export default function useFetchApprovalQueue() {
    const { hasAnyPermission } = usePermission();
    const canApprove = hasAnyPermission([Permission.REQUESTS_APPROVE_BUSINESS, Permission.REQUESTS_READ_DEPARTMENT]);

    const result = useGet<PaginatedRequestsResponse, ErrorResponse>(requestsRoutes.api.department(), {
        keys: [...approvalQueueQueryKey],
        queryParams: { status: 'PENDING_HOD_APPROVAL', limit: 100 },
        enabled: canApprove,
    });

    return {
        ...result,
        requests: result.response?.items ?? [],
        total: result.response?.meta.total ?? 0,
        showLoader: canApprove && (result.isLoading || result.isPending),
    };
}
