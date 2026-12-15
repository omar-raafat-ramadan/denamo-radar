import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';
import type { AdminUser } from '@/features/admin/types/Admin';

import { usersQueryKey, usersRoutes } from '../routes/usersRoutes';

type UseSetUserStatusReturn = {
    submit: (isActive: boolean, onDone?: () => void) => void;
    isPending: boolean;
};

export default function useSetUserStatus(userId: string): UseSetUserStatusReturn {
    const { axiosInstance } = useAxios();

    const mutation = useMutation({
        mutationFn: async (isActive: boolean) => {
            const res = await axiosInstance.patch<AdminUser>(usersRoutes.api.status(userId), { isActive });
            return { user: res.data, isActive };
        },
        onSuccess: ({ user, isActive }) => {
            void queryClient.invalidateQueries({ queryKey: usersQueryKey });
            void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
            toast.success(`${user.name || user.email} ${isActive ? 'activated' : 'deactivated'}`);
        },
        onError: (err) => {
            toast.error(getApiErrorMessage(err, 'Failed to change this user’s status. Please try again.'));
        },
    });

    function submit(isActive: boolean, onDone?: () => void): void {
        if (mutation.isPending) return;
        mutation.mutate(isActive, { onSuccess: () => onDone?.() });
    }

    return { submit, isPending: mutation.isPending };
}
