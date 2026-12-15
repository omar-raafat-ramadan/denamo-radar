import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';
import type { AdminDepartment } from '@/features/admin/types/Admin';
import { usersQueryKey } from '@/features/users/routes/usersRoutes';

import { departmentDetailsQueryKey, departmentsQueryKey, departmentsRoutes } from '../routes/departmentsRoutes';
import type { DepartmentRequestBody } from '../types/Department';

type UseSaveDepartmentReturn = {
    submit: (payload: DepartmentRequestBody, onDone?: () => void) => void;
    isPending: boolean;
};

/** Creates a department when `departmentId` is null, otherwise updates it. */
export default function useSaveDepartment(departmentId: string | null): UseSaveDepartmentReturn {
    const { axiosInstance } = useAxios();

    const mutation = useMutation({
        mutationFn: async (payload: DepartmentRequestBody) => {
            if (!departmentId) {
                const res = await axiosInstance.post<AdminDepartment>(departmentsRoutes.api.base(), {
                    name: payload.name,
                    ...(payload.hodId ? { hodId: payload.hodId } : {}),
                });
                return res.data;
            }

            const res = await axiosInstance.patch<AdminDepartment>(departmentsRoutes.api.details(departmentId), {
                name: payload.name,
            });
            await axiosInstance.patch<AdminDepartment>(`${departmentsRoutes.api.details(departmentId)}/hod`, {
                hodId: payload.hodId ?? null,
            });
            return res.data;
        },
        onSuccess: ({ name }) => {
            void queryClient.invalidateQueries({ queryKey: departmentsQueryKey });
            if (departmentId) {
                void queryClient.invalidateQueries({ queryKey: departmentDetailsQueryKey(departmentId) });
            }
            void queryClient.invalidateQueries({ queryKey: usersQueryKey });
            void queryClient.invalidateQueries({ queryKey: ['admin', 'departments'] });
            toast.success(departmentId ? `${name} updated` : `${name} created`);
        },
        onError: (err) => {
            toast.error(getApiErrorMessage(err, 'Failed to save this department. Please try again.'));
        },
    });

    function submit(payload: DepartmentRequestBody, onDone?: () => void): void {
        if (mutation.isPending) return;
        mutation.mutate(payload, { onSuccess: () => onDone?.() });
    }

    return { submit, isPending: mutation.isPending };
}
