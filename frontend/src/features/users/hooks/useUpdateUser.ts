import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';
import type { AdminDepartment, AdminUser } from '@/features/admin/types/Admin';
import { departmentsQueryKey, departmentsRoutes } from '@/features/departments/routes/departmentsRoutes';

import { usersQueryKey, usersRoutes } from '../routes/usersRoutes';
import type { UpdateUserRequestBody } from '../types/User';

type UseUpdateUserReturn = {
    submit: (payload: UpdateUserRequestBody, onDone?: () => void) => void;
    isPending: boolean;
};

export default function useUpdateUser(userId: string): UseUpdateUserReturn {
    const { axiosInstance } = useAxios();

    const mutation = useMutation({
        mutationFn: async (payload: UpdateUserRequestBody) => {
            const res = await axiosInstance.patch<AdminUser>(usersRoutes.api.details(userId), {
                name: payload.name,
                role: payload.role.toUpperCase(),
                departmentId: payload.departmentId,
            });

            // Sync HOD assignments via PATCH /departments/:id/hod
            const deptRes = await axiosInstance.get<AdminDepartment[]>(departmentsRoutes.api.base());
            const currentHeadedIds = new Set(
                deptRes.data.filter((d) => d.hodId === userId).map((d) => d.id)
            );
            const nextHeadedIds = new Set(payload.hodDepartmentIds);

            const toAssign = [...nextHeadedIds].filter((id) => !currentHeadedIds.has(id));
            const toRemove = [...currentHeadedIds].filter((id) => !nextHeadedIds.has(id));

            await Promise.all([
                ...toAssign.map((deptId) =>
                    axiosInstance.patch(`${departmentsRoutes.api.details(deptId)}/hod`, { hodId: userId })
                ),
                ...toRemove.map((deptId) =>
                    axiosInstance.patch(`${departmentsRoutes.api.details(deptId)}/hod`, { hodId: null })
                ),
            ]);

            return res.data;
        },
        onSuccess: ({ name, email }) => {
            void queryClient.invalidateQueries({ queryKey: usersQueryKey });
            void queryClient.invalidateQueries({ queryKey: departmentsQueryKey });
            void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
            void queryClient.invalidateQueries({ queryKey: ['admin', 'departments'] });
            toast.success(`${name || email} updated`);
        },
        onError: (err) => {
            toast.error(getApiErrorMessage(err, 'Failed to update this user. Please try again.'));
        },
    });

    function submit(payload: UpdateUserRequestBody, onDone?: () => void): void {
        if (mutation.isPending) return;
        mutation.mutate(payload, { onSuccess: () => onDone?.() });
    }

    return { submit, isPending: mutation.isPending };
}
