'use client';

import useFilters from '@/core/filters/hooks/useFilters';
import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { Meta } from '@/core/http/types/Meta';
import { Permission } from '@/modules/auth/enums/Permission';
import usePermission from '@/modules/auth/hooks/usePermission';

import { filterParams } from '../constants/filterParams';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { Request } from '../types/Request';
import type { PaginatedRequestsResponse, RequestScope } from '../types/RequestsResponse';
import { toTableMeta } from '../types/RequestsResponse';

export default function useFetchRequests() {
    const filters = useFilters({ schema: filterParams });
    const { hasPermission } = usePermission();

    const canReadOwn = hasPermission(Permission.REQUESTS_READ_OWN);
    const canReadDepartment = hasPermission(Permission.REQUESTS_READ_DEPARTMENT);
    const canReadAll = hasPermission(Permission.REQUESTS_READ_ALL);

    const rawScope = (filters.get('scope') as RequestScope | null) ?? (canReadOwn ? 'mine' : canReadDepartment ? 'department' : 'all');

    const effectiveScope: RequestScope =
        rawScope === 'mine' && canReadOwn
            ? 'mine'
            : rawScope === 'department' && canReadDepartment
              ? 'department'
              : rawScope === 'all' && canReadAll
                ? 'all'
                : canReadOwn
                  ? 'mine'
                  : canReadDepartment
                    ? 'department'
                    : 'all';

    const endpoint =
        effectiveScope === 'mine'
            ? requestsRoutes.api.mine()
            : effectiveScope === 'department'
              ? requestsRoutes.api.department()
              : requestsRoutes.api.base();

    const queryParams = {
        page: Number(filters.get('page') ?? 1),
        limit: Number(filters.get('perPage') ?? 20),
        ...(filters.get('search') ? { search: filters.get('search') } : {}),
        ...(filters.get('type') ? { type: filters.get('type') } : {}),
        ...(filters.get('status') ? { status: filters.get('status') } : {}),
        ...(filters.get('gearModuleId') ? { gearModuleId: filters.get('gearModuleId') } : {}),
    };

    const result = useGet<PaginatedRequestsResponse, ErrorResponse>(endpoint, {
        keys: ['requests', 'list', effectiveScope, JSON.stringify(queryParams)],
        queryParams,
        keepPreviousData: true,
        staleTime: 30_000,
    });

    const requests: Request[] = result.response?.items ?? [];
    const meta: Meta | undefined = result.response?.meta ? toTableMeta(result.response.meta) : undefined;

    return {
        ...result,
        effectiveScope,
        requests,
        meta,
        showLoader: result.isLoading || result.isPending,
    };
}
