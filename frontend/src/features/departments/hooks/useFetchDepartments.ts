import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { UseGetResult } from '@/core/http/types/UseGetResult';

import { getMockDepartmentList } from '../functions/getMockDepartmentList';
import { departmentsQueryKey, departmentsRoutes } from '../routes/departmentsRoutes';
import type { DepartmentListItem } from '../types/Department';
import type { DepartmentsResponse } from '../types/DepartmentsResponse';

/** Serve dummy data through `useGet`'s cache without hitting the network until the API is ready. */
export const isUsingDummyDepartments = true;

type UseFetchDepartmentsReturn = UseGetResult<DepartmentsResponse, ErrorResponse> & {
    departments: DepartmentListItem[];
    showLoader: boolean;
};

export default function useFetchDepartments(): UseFetchDepartmentsReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const result = useGet<DepartmentsResponse, ErrorResponse>(departmentsRoutes.api.base(), {
        keys: departmentsQueryKey,
        enabled: !isUsingDummyDepartments,
        initialData: isUsingDummyDepartments ? { data: getMockDepartmentList() } : undefined,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return {
        ...result,
        departments: result.response?.data ?? [],
        showLoader: !isUsingDummyDepartments && (result.isLoading || result.isPending),
    };
}
