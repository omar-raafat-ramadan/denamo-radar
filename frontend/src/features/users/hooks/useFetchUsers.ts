import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { UseGetResult } from '@/core/http/types/UseGetResult';
import type { AdminDepartment, AdminUser } from '@/features/admin/types/Admin';
import { departmentsQueryKey, departmentsRoutes } from '@/features/departments/routes/departmentsRoutes';

import { usersQueryKey, usersRoutes } from '../routes/usersRoutes';
import type { UserListItem, UserRole } from '../types/User';

type PaginatedUsersResponse = {
    items: AdminUser[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
};

type UseFetchUsersReturn = UseGetResult<PaginatedUsersResponse, ErrorResponse> & {
    users: UserListItem[];
    meta: PaginatedUsersResponse['meta'] | null;
    showLoader: boolean;
};

export default function useFetchUsers(): UseFetchUsersReturn {
    const result = useGet<PaginatedUsersResponse, ErrorResponse>(usersRoutes.api.base(), {
        keys: usersQueryKey,
    });

    const departmentsResult = useGet<AdminDepartment[], ErrorResponse>(departmentsRoutes.api.base(), {
        keys: departmentsQueryKey,
    });

    const departments = departmentsResult.response ?? [];

    const users: UserListItem[] = (result.response?.items ?? []).map((user) => ({
        id: user.id,
        name: user.name || user.email,
        email: user.email,
        role: user.role.toLowerCase() as UserRole,
        departmentId: user.department?.id ?? '',
        isActive: user.isActive,
        department: user.department ?? { id: '', name: '—' },
        headOf: departments
            .filter((dept) => dept.hodId === user.id)
            .map((dept) => ({ id: dept.id, name: dept.name })),
    }));

    return {
        ...result,
        users,
        meta: result.response?.meta ?? null,
        showLoader: result.isLoading || result.isPending,
    };
}
