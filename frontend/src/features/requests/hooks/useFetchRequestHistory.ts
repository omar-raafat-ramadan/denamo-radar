'use client';

import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';

import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestPerson, RequestStatus } from '../types/Request';

export type RequestHistoryEntry = {
    id: string;
    action: string;
    fromStatus: RequestStatus | null;
    toStatus: RequestStatus;
    comment: string | null;
    actor: RequestPerson;
    createdAt: string;
};

export type RequestHistoryResponse = {
    requestId: string;
    trackingId: string | null;
    currentStatus: RequestStatus;
    history: RequestHistoryEntry[];
};

export default function useFetchRequestHistory(id: string, enabled = true) {
    const query = useGet<RequestHistoryResponse, ErrorResponse>(requestsRoutes.api.history(id), {
        keys: ['requests', 'history', id],
        enabled: enabled && Boolean(id),
        showErrorToast: false,
    });

    return {
        ...query,
        history: query.response?.history ?? [],
    };
}
