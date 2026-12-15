import type { AxiosError } from 'axios';

import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { UseGetResult } from '@/core/http/types/UseGetResult';

import { departmentDetailsQueryKey, departmentsRoutes } from '../routes/departmentsRoutes';
import type { DepartmentDetails, DepartmentMember } from '../types/Department';

type DepartmentDetailsApiResponse = {
    id: string;
    name: string;
    hodId: string | null;
    hod: {
        id: string;
        name: string | null;
        email: string;
        role: string;
    } | null;
    users: DepartmentMember[];
    _count?: {
        users?: number;
        requests?: number;
    };
    createdAt: string;
    updatedAt: string;
};

type UseFetchDepartmentDetailsReturn = UseGetResult<DepartmentDetailsApiResponse, ErrorResponse> & {
    department: DepartmentDetails | null;
    showLoader: boolean;
    isNotFound: boolean;
};

export default function useFetchDepartmentDetails(id: string): UseFetchDepartmentDetailsReturn {
    const result = useGet<DepartmentDetailsApiResponse, ErrorResponse>(departmentsRoutes.api.details(id), {
        keys: departmentDetailsQueryKey(id),
        enabled: Boolean(id),
    });

    const raw = result.response;
    const department: DepartmentDetails | null = raw
        ? {
              id: raw.id,
              name: raw.name,
              hodId: raw.hodId ?? null,
              createdAt: raw.createdAt,
              updatedAt: raw.updatedAt,
              hod: raw.hod
                  ? {
                        id: raw.hod.id,
                        name: raw.hod.name || raw.hod.email,
                        email: raw.hod.email,
                        role: raw.hod.role,
                    }
                  : null,
              memberCount: raw._count?.users ?? raw.users?.length ?? 0,
              requestCount: raw._count?.requests ?? 0,
              members: raw.users ?? [],
          }
        : null;

    const status = (result.error as AxiosError<ErrorResponse> | null)?.response?.status;

    return {
        ...result,
        department,
        showLoader: result.isLoading || result.isPending,
        isNotFound: status === 404 || status === 400,
    };
}
