'use client';

import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';

import type { RequestStatus, RequestType } from '../types/Request';
import type { PaginatedRequestsResponse } from '../types/RequestsResponse';

type QueueQueryParams = {
    status?: RequestStatus;
    type?: RequestType;
    gearModuleId?: string;
    search?: string;
    page?: number;
    limit?: number;
};

export default function useFetchQueue(
    endpoint: string,
    queryKey: readonly (string | number)[],
    queryParams: QueueQueryParams = {},
    enabled = true
) {
    const result = useGet<PaginatedRequestsResponse, ErrorResponse>(endpoint, {
        keys: [...queryKey, JSON.stringify(queryParams)],
        queryParams: { limit: 100, ...queryParams },
        enabled,
        showErrorToast: false,
    });

    return {
        ...result,
        requests: result.response?.items ?? [],
        meta: result.response?.meta,
        showLoader: enabled && (result.isLoading || result.isPending),
    };
}
