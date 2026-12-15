import { useState } from 'react';

import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import { usePost } from '@/core/http/hooks/usePost';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { MutationVars } from '@/core/http/types/MutationVars';

import { decideMockRequest } from '../functions/decideMockRequest';
import { getMockRequestDetails } from '../functions/mockRequestStore';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestDecisionRequestBody } from '../types/RequestDecisionRequestBody';
import type { RequestUpserted } from '../types/RequestUpserted';

import { getRequestDetailsQueryKey } from './useFetchRequestDetails';

type UseDecideRequestReturn = {
    decide: (payload: RequestDecisionRequestBody, onDone?: () => void) => void;
    isPending: boolean;
    pendingDecision: RequestDecisionRequestBody['decision'] | null;
};

const isUsingDummyData = true;

// ----------------------------------------------------------------------------------------------------
// MARK: Hook Implementation
// ----------------------------------------------------------------------------------------------------
export default function useDecideRequest(id: string): UseDecideRequestReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const [pendingDecision, setPendingDecision] = useState<RequestDecisionRequestBody['decision'] | null>(null);

    const apiMutation = usePost<RequestUpserted, RequestDecisionRequestBody, ErrorResponse>(requestsRoutes.api.decision(id), {
        showErrorToast: false,
    });
    const dummyMutation = useMutation<RequestUpserted, AxiosError<ErrorResponse>, MutationVars<RequestDecisionRequestBody>>({
        mutationFn: (variables) => decideMockRequest(id, variables),
    });
    const { submit: submitHandler, isPending } = isUsingDummyData
        ? { submit: dummyMutation.mutate, isPending: dummyMutation.isPending }
        : apiMutation;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function decide(payload: RequestDecisionRequestBody, onDone?: () => void): void {
        if (isPending) return;
        setPendingDecision(payload.decision);

        submitHandler(
            { payload },
            {
                onSuccess: ({ trackingId, currentOwner }) => {
                    if (isUsingDummyData) {
                        queryClient.setQueryData(getRequestDetailsQueryKey(id), { data: getMockRequestDetails(id) });
                        queryClient.removeQueries({ queryKey: [requestsRoutes.api.base()] });
                    } else {
                        void queryClient.invalidateQueries({ queryKey: getRequestDetailsQueryKey(id) });
                        void queryClient.invalidateQueries({ queryKey: [requestsRoutes.api.base()] });
                    }
                    if (payload.decision === 'approved') {
                        toast.success(`${trackingId} approved`, { description: `Sent to ${currentOwner.name} (${currentOwner.role}).` });
                    } else {
                        toast.success(`${trackingId} rejected`, { description: 'The requester has been notified.' });
                    }
                    onDone?.();
                },
                onError: (requestError) => {
                    toast.error(requestError.response?.data?.message ?? 'Failed to record your decision. Please try again.');
                },
                onSettled: () => setPendingDecision(null),
            }
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return { decide, isPending, pendingDecision };
}
