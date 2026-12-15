import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { UseGetResult } from '@/core/http/types/UseGetResult';

import { getMockApprovalQueue } from '../functions/getMockApprovalQueue';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { ApprovalQueueResponse } from '../types/ApprovalQueueResponse';
import type { Request } from '../types/Request';

export const isUsingDummyApprovalQueue = true;

export const approvalQueueQueryKey = [requestsRoutes.api.approvals()];

type UseFetchApprovalQueueReturn = UseGetResult<ApprovalQueueResponse, ErrorResponse> & {
    requests: Request[];
    showLoader: boolean;
};

export default function useFetchApprovalQueue(): UseFetchApprovalQueueReturn {
    const result = useGet<ApprovalQueueResponse, ErrorResponse>(requestsRoutes.api.approvals(), {
        keys: approvalQueueQueryKey,
        enabled: !isUsingDummyApprovalQueue,
        initialData: isUsingDummyApprovalQueue ? { data: getMockApprovalQueue() } : undefined,
    });

    return {
        ...result,
        requests: result.response?.data ?? [],
        showLoader: !isUsingDummyApprovalQueue && (result.isLoading || result.isPending),
    };
}
