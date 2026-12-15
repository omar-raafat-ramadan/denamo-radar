import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import { usePatch } from '@/core/http/hooks/usePatch';
import { usePost } from '@/core/http/hooks/usePost';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { MutationVars } from '@/core/http/types/MutationVars';
import { syncMasterDirectory } from '@/features/users/functions/syncMasterDirectory';

import { saveMockDepartment } from '../functions/saveMockDepartment';
import { departmentsQueryKey, departmentsRoutes } from '../routes/departmentsRoutes';
import type { Department, DepartmentRequestBody } from '../types/Department';

import { isUsingDummyDepartments } from './useFetchDepartments';

type UseSaveDepartmentReturn = {
    submit: (payload: DepartmentRequestBody, onDone?: () => void) => void;
    isPending: boolean;
};

// ----------------------------------------------------------------------------------------------------
// MARK: Hook Implementation
// ----------------------------------------------------------------------------------------------------
/** Creates a department when `departmentId` is null, otherwise updates it. */
export default function useSaveDepartment(departmentId: string | null): UseSaveDepartmentReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const createMutation = usePost<Department, DepartmentRequestBody, ErrorResponse>(departmentsRoutes.api.base(), { showErrorToast: false });
    const updateMutation = usePatch<Department, DepartmentRequestBody, ErrorResponse>(departmentsRoutes.api.details(departmentId ?? ''), { showErrorToast: false });
    const dummyMutation = useMutation<Department, AxiosError<ErrorResponse>, MutationVars<DepartmentRequestBody>>({
        mutationFn: (variables) => saveMockDepartment(departmentId, variables),
    });
    const apiMutation = departmentId ? updateMutation : createMutation;
    const { submit: submitHandler, isPending } = isUsingDummyDepartments ? { submit: dummyMutation.mutate, isPending: dummyMutation.isPending } : apiMutation;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function submit(payload: DepartmentRequestBody, onDone?: () => void): void {
        if (isPending) return;

        submitHandler(
            { payload },
            {
                onSuccess: ({ name }) => {
                    if (isUsingDummyDepartments) syncMasterDirectory();
                    else void queryClient.invalidateQueries({ queryKey: departmentsQueryKey });
                    toast.success(departmentId ? `${name} updated` : `${name} created`);
                    onDone?.();
                },
                onError: (requestError) => {
                    toast.error(requestError.response?.data?.message ?? requestError.message ?? 'Failed to save this department. Please try again.');
                },
            }
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return { submit, isPending };
}
