import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';
import type { ReasonItem } from '@/features/master-data/types/MasterData';

import { reasonsQueryKey, reasonsRoutes } from '../routes/reasonsRoutes';
import type { ReasonRequestBody } from '../types/Reason';

type UseSaveReasonReturn = {
    submit: (payload: ReasonRequestBody, onDone?: () => void) => void;
    isPending: boolean;
};

/** Creates a reason when `reasonId` is null, otherwise updates it (including activating and deactivating it). */
export default function useSaveReason(reasonId: string | null): UseSaveReasonReturn {
    const { axiosInstance } = useAxios();

    const mutation = useMutation({
        mutationFn: async (payload: ReasonRequestBody) => {
            const backendType = payload.type.toUpperCase();
            if (!reasonId) {
                const res = await axiosInstance.post<ReasonItem>(reasonsRoutes.api.base(), {
                    label: payload.label,
                    type: backendType,
                });
                if (!payload.isActive) {
                    const patched = await axiosInstance.patch<ReasonItem>(reasonsRoutes.api.details(res.data.id), {
                        isActive: false,
                    });
                    return patched.data;
                }
                return res.data;
            }

            const res = await axiosInstance.patch<ReasonItem>(reasonsRoutes.api.details(reasonId), {
                label: payload.label,
                type: backendType,
                isActive: payload.isActive,
            });
            return res.data;
        },
        onSuccess: ({ label }) => {
            void queryClient.invalidateQueries({ queryKey: reasonsQueryKey });
            void queryClient.invalidateQueries({ queryKey: ['master-data', 'reasons'] });
            toast.success(reasonId ? `“${label}” updated` : `“${label}” added`);
        },
        onError: (err) => {
            toast.error(getApiErrorMessage(err, 'Failed to save this reason. Please try again.'));
        },
    });

    function submit(payload: ReasonRequestBody, onDone?: () => void): void {
        if (mutation.isPending) return;
        mutation.mutate(payload, { onSuccess: () => onDone?.() });
    }

    return { submit, isPending: mutation.isPending };
}
