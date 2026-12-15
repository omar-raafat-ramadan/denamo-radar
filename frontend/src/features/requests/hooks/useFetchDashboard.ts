'use client';

import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';

import { requestsRoutes } from '../routes/requestsRoutes';
import type { BusinessImpact, RequestStatus, RequestType } from '../types/Request';
import type { RequestScope } from '../types/RequestsResponse';

export type DashboardStats = {
    total: number;
    byStatus: { status: RequestStatus; count: number }[];
    byType: { type: RequestType; count: number }[];
    byBusinessImpact: { businessImpact: BusinessImpact | null; count: number }[];
    pendingApprovalsCount?: number;
    byDepartment?: { departmentId: string; departmentName: string; count: number }[];
    byGearModule?: { gearModuleId: string | null; gearModuleName: string; count: number }[];
};

export default function useFetchDashboard(scope: RequestScope, enabled = true) {
    const endpoint =
        scope === 'mine'
            ? requestsRoutes.api.dashboardMe()
            : scope === 'department'
              ? requestsRoutes.api.dashboardDepartment()
              : requestsRoutes.api.dashboardPipeline();

    const query = useGet<DashboardStats, ErrorResponse>(endpoint, {
        keys: ['requests', 'dashboard', scope],
        enabled,
        showErrorToast: false,
    });

    return {
        ...query,
        stats: query.response ?? null,
    };
}
