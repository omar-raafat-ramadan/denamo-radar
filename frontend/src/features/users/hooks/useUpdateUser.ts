import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import { usePatch } from '@/core/http/hooks/usePatch';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { MutationVars } from '@/core/http/types/MutationVars';

import { syncMasterDirectory } from '../functions/syncMasterDirectory';
import { updateMockUser } from '../functions/updateMockUser';
import { usersQueryKey, usersRoutes } from '../routes/usersRoutes';
import type { UpdateUserRequestBody, User } from '../types/User';

import { isUsingDummyUsers } from './useFetchUsers';

type UseUpdateUserReturn = {
    submit: (payload: UpdateUserRequestBody, onDone?: () => void) => void;
    isPending: boolean;
};

// ----------------------------------------------------------------------------------------------------
// MARK: Hook Implementation
// ----------------------------------------------------------------------------------------------------
export default function useUpdateUser(userId: string): UseUpdateUserReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    // NOTE: the API splits this in two: PATCH /users/:id (name, role, departmentId), then PATCH /departments/:id/hod for each department whose HOD changed.
    const apiMutation = usePatch<User, UpdateUserRequestBody, ErrorResponse>(usersRoutes.api.details(userId), { showErrorToast: false });
    const dummyMutation = useMutation<User, AxiosError<ErrorResponse>, MutationVars<UpdateUserRequestBody>>({
        mutationFn: (variables) => updateMockUser(userId, variables),
    });
    const { submit: submitHandler, isPending } = isUsingDummyUsers ? { submit: dummyMutation.mutate, isPending: dummyMutation.isPending } : apiMutation;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function submit(payload: UpdateUserRequestBody, onDone?: () => void): void {
        if (isPending) return;

        submitHandler(
            { payload },
            {
                onSuccess: ({ name }) => {
                    if (isUsingDummyUsers) syncMasterDirectory();
                    else void queryClient.invalidateQueries({ queryKey: usersQueryKey });
                    toast.success(`${name} updated`);
                    onDone?.();
                },
                onError: (requestError) => {
                    toast.error(requestError.response?.data?.message ?? requestError.message ?? 'Failed to update this user. Please try again.');
                },
            }
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return { submit, isPending };
}
