import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import { usePost } from '@/core/http/hooks/usePost';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { MutationVars } from '@/core/http/types/MutationVars';
import { requestStatusOptions } from '../constants/requestOptions';
import { getMockApprovalQueue } from '../functions/getMockApprovalQueue';
import { getMockRequestDetails } from '../functions/mockRequestStore';
import { submitMockWorkflowStage } from '../functions/submitMockWorkflowStage';
import { syncWorkflowRequests } from '../functions/syncWorkflowRequests';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestUpserted } from '../types/RequestUpserted';
import type { WorkflowStage, WorkflowStageRequestBody } from '../types/WorkflowStage';

import { approvalQueueQueryKey } from './useFetchApprovalQueue';
import { getRequestDetailsQueryKey } from './useFetchRequestDetails';
import { workflowRequestsQueryKey } from './useFetchWorkflowRequests';

type UseSubmitWorkflowStageReturn = {
    submit: (payload: WorkflowStageRequestBody, onDone?: () => void) => void;
    isPending: boolean;
};

const isUsingDummyData = true;

// ----------------------------------------------------------------------------------------------------
// MARK: Hook Implementation
// ----------------------------------------------------------------------------------------------------
export default function useSubmitWorkflowStage(requestId: string, stage: WorkflowStage): UseSubmitWorkflowStageReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    // NOTE: once the API is live, send these values as FormData so the uploaded files go with them.
    const apiMutation = usePost<RequestUpserted, WorkflowStageRequestBody, ErrorResponse>(requestsRoutes.api.workflowStage(requestId, stage.id), {
        showErrorToast: false,
    });
    const dummyMutation = useMutation<RequestUpserted, AxiosError<ErrorResponse>, MutationVars<WorkflowStageRequestBody>>({
        mutationFn: (variables) => submitMockWorkflowStage(requestId, stage, variables),
    });
    const { submit: submitHandler, isPending } = isUsingDummyData ? { submit: dummyMutation.mutate, isPending: dummyMutation.isPending } : apiMutation;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function submit(payload: WorkflowStageRequestBody, onDone?: () => void): void {
        if (isPending) return;

        submitHandler(
            { payload },
            {
                onSuccess: ({ title, status, currentOwner }) => {
                    if (isUsingDummyData) {
                        queryClient.setQueryData(getRequestDetailsQueryKey(requestId), { data: getMockRequestDetails(requestId) });
                        queryClient.setQueryData(approvalQueueQueryKey, { data: getMockApprovalQueue() });
                        queryClient.removeQueries({ queryKey: [requestsRoutes.api.base()] });
                        syncWorkflowRequests();
                    } else {
                        void queryClient.invalidateQueries({ queryKey: getRequestDetailsQueryKey(requestId) });
                        void queryClient.invalidateQueries({ queryKey: workflowRequestsQueryKey });
                        void queryClient.invalidateQueries({ queryKey: [requestsRoutes.api.base()] });
                    }
                    toast.success(`“${title}” updated`, {
                        description: `${stage.title}: now ${requestStatusOptions[status].label.toLowerCase()}, with ${currentOwner.name}.`,
                    });
                    onDone?.();
                },
                onError: (requestError) => {
                    toast.error(requestError.response?.data?.message ?? requestError.message ?? 'Failed to save this stage. Please try again.');
                },
            }
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return { submit, isPending };
}
