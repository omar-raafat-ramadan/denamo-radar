import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { UseGetResult } from '@/core/http/types/UseGetResult';
import type { AdminDepartment } from '@/features/admin/types/Admin';

import { departmentsQueryKey, departmentsRoutes } from '../routes/departmentsRoutes';
import type { DepartmentListItem } from '../types/Department';

type UseFetchDepartmentsReturn = UseGetResult<AdminDepartment[], ErrorResponse> & {
    departments: DepartmentListItem[];
    showLoader: boolean;
};

export default function useFetchDepartments(): UseFetchDepartmentsReturn {
    const result = useGet<AdminDepartment[], ErrorResponse>(departmentsRoutes.api.base(), {
        keys: departmentsQueryKey,
    });

    const departments: DepartmentListItem[] = (result.response ?? []).map((dept) => ({
        id: dept.id,
        name: dept.name,
        hodId: dept.hodId ?? null,
        updatedAt: dept.updatedAt,
        hod: dept.hod ? { id: dept.hod.id, name: dept.hod.name || dept.hod.email } : null,
        memberCount: dept._count?.users ?? 0,
    }));

    return {
        ...result,
        departments,
        showLoader: result.isLoading || result.isPending,
    };
}
