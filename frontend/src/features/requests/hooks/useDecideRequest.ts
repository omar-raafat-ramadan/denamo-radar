'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import { getApiErrorMessage, readableApiMessage } from '@/core/http/utils/getApiErrorMessage';

import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestMutationResponse } from '../types/RequestUpserted';

export type HodDecisionPayload = {
    decision: 'approved' | 'rejected';
    reasonId?: string;
    comment?: string;
};

export default function useDecideRequest(requestId: string) {
    const { axiosInstance } = useAxios();

    const mutation = useMutation({
        mutationFn: async (payload: HodDecisionPayload) => {
            if (payload.decision === 'approved') {
                const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.hodApprove(requestId));
                return res.data;
            }
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.hodReject(requestId), {
                reasonId: payload.reasonId,
                ...(payload.comment ? { comment: payload.comment } : {}),
            });
            return res.data;
        },
        onSuccess: (data) => {
            void queryClient.invalidateQueries({ queryKey: ['requests'] });
            toast.success(readableApiMessage(data.message, 'Decision recorded.'));
        },
        onError: (err) => {
            toast.error(getApiErrorMessage(err, 'Failed to record decision.'));
        },
    });

    function decide(payload: HodDecisionPayload, onDone?: () => void): void {
        if (mutation.isPending) return;
        mutation.mutate(payload, { onSuccess: () => onDone?.() });
    }

    return {
        decide,
        isPending: mutation.isPending,
    };
}
