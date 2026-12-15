import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import { usePatch } from '@/core/http/hooks/usePatch';
import { usePost } from '@/core/http/hooks/usePost';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { MutationVars } from '@/core/http/types/MutationVars';

import { getMockReasons } from '../functions/mockReasonStore';
import { saveMockReason } from '../functions/saveMockReason';
import { reasonsQueryKey, reasonsRoutes } from '../routes/reasonsRoutes';
import type { Reason, ReasonRequestBody } from '../types/Reason';

import { isUsingDummyReasons } from './useFetchReasons';

type UseSaveReasonReturn = {
    submit: (payload: ReasonRequestBody, onDone?: () => void) => void;
    isPending: boolean;
};

// ----------------------------------------------------------------------------------------------------
// MARK: Hook Implementation
// ----------------------------------------------------------------------------------------------------
/** Creates a reason when `reasonId` is null, otherwise updates it (including activating and deactivating it). */
export default function useSaveReason(reasonId: string | null): UseSaveReasonReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const createMutation = usePost<Reason, ReasonRequestBody, ErrorResponse>(reasonsRoutes.api.base(), { showErrorToast: false });
    const updateMutation = usePatch<Reason, ReasonRequestBody, ErrorResponse>(reasonsRoutes.api.details(reasonId ?? ''), { showErrorToast: false });
    const dummyMutation = useMutation<Reason, AxiosError<ErrorResponse>, MutationVars<ReasonRequestBody>>({
        mutationFn: (variables) => saveMockReason(reasonId, variables),
    });
    const apiMutation = reasonId ? updateMutation : createMutation;
    const { submit: submitHandler, isPending } = isUsingDummyReasons ? { submit: dummyMutation.mutate, isPending: dummyMutation.isPending } : apiMutation;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function submit(payload: ReasonRequestBody, onDone?: () => void): void {
        if (isPending) return;

        submitHandler(
            { payload },
            {
                onSuccess: ({ label }) => {
                    if (isUsingDummyReasons) queryClient.setQueryData(reasonsQueryKey, { data: getMockReasons() });
                    else void queryClient.invalidateQueries({ queryKey: reasonsQueryKey });
                    toast.success(reasonId ? `“${label}” updated` : `“${label}” added`);
                    onDone?.();
                },
                onError: (requestError) => {
                    toast.error(requestError.response?.data?.message ?? requestError.message ?? 'Failed to save this reason. Please try again.');
                },
            }
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return { submit, isPending };
}
