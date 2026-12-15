import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { UseGetResult } from '@/core/http/types/UseGetResult';

import { getMockWorkflowRequests } from '../functions/getMockWorkflowRequests';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { WorkflowRequest } from '../types/WorkflowStage';

/** Serve dummy data through `useGet`'s cache without hitting the network until the API is ready. */
export const isUsingDummyWorkflowRequests = true;

export const workflowRequestsQueryKey = [requestsRoutes.api.workflow()];

type WorkflowRequestsResponse = { data: WorkflowRequest[] };

type UseFetchWorkflowRequestsReturn = UseGetResult<WorkflowRequestsResponse, ErrorResponse> & {
    requests: WorkflowRequest[];
    showLoader: boolean;
};

export default function useFetchWorkflowRequests(): UseFetchWorkflowRequestsReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const result = useGet<WorkflowRequestsResponse, ErrorResponse>(requestsRoutes.api.workflow(), {
        keys: workflowRequestsQueryKey,
        enabled: !isUsingDummyWorkflowRequests,
        initialData: isUsingDummyWorkflowRequests ? { data: getMockWorkflowRequests() } : undefined,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return {
        ...result,
        requests: result.response?.data ?? [],
        showLoader: !isUsingDummyWorkflowRequests && (result.isLoading || result.isPending),
    };
}
