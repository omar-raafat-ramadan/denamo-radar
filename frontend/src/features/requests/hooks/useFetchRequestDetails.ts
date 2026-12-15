'use client';

import type { AxiosError } from 'axios';

import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';

import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestDetails } from '../types/RequestDetails';

export function getRequestDetailsQueryKey(id: string): [string, string] {
    return ['requests', id];
}

export default function useFetchRequestDetails({ id, enabled = true }: { id: string; enabled?: boolean }) {
    const result = useGet<RequestDetails, AxiosError<ErrorResponse>>(id ? requestsRoutes.api.details(id) : null, {
        keys: getRequestDetailsQueryKey(id),
        enabled: Boolean(id) && enabled,
        showErrorToast: false,
    });

    const status = (result.error as AxiosError | null)?.response?.status;

    return {
        ...result,
        request: result.response ?? null,
        isNotFound: status === 404,
        isForbidden: status === 403,
        showLoader: enabled && (result.isLoading || result.isPending),
    };
}
