import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import { usePatch } from '@/core/http/hooks/usePatch';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { MutationVars } from '@/core/http/types/MutationVars';

import { setMockUserStatus } from '../functions/setMockUserStatus';
import { syncMasterDirectory } from '../functions/syncMasterDirectory';
import { usersQueryKey, usersRoutes } from '../routes/usersRoutes';
import type { User, UserStatusRequestBody } from '../types/User';

import { isUsingDummyUsers } from './useFetchUsers';

type UseSetUserStatusReturn = {
    submit: (isActive: boolean, onDone?: () => void) => void;
    isPending: boolean;
};

// ----------------------------------------------------------------------------------------------------
// MARK: Hook Implementation
// ----------------------------------------------------------------------------------------------------
export default function useSetUserStatus(userId: string): UseSetUserStatusReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const apiMutation = usePatch<User, UserStatusRequestBody, ErrorResponse>(usersRoutes.api.status(userId), { showErrorToast: false });
    const dummyMutation = useMutation<User, AxiosError<ErrorResponse>, MutationVars<UserStatusRequestBody>>({
        mutationFn: (variables) => setMockUserStatus(userId, variables),
    });
    const { submit: submitHandler, isPending } = isUsingDummyUsers ? { submit: dummyMutation.mutate, isPending: dummyMutation.isPending } : apiMutation;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function submit(isActive: boolean, onDone?: () => void): void {
        if (isPending) return;

        submitHandler(
            { payload: { isActive } },
            {
                onSuccess: ({ name }) => {
                    if (isUsingDummyUsers) syncMasterDirectory();
                    else void queryClient.invalidateQueries({ queryKey: usersQueryKey });
                    toast.success(`${name} ${isActive ? 'activated' : 'deactivated'}`);
                    onDone?.();
                },
                onError: (requestError) => {
                    toast.error(requestError.response?.data?.message ?? requestError.message ?? 'Failed to change this user’s status. Please try again.');
                },
            }
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return { submit, isPending };
}
