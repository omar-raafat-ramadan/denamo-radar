'use client';

import { useQuery } from '@tanstack/react-query';

import { AUTH_QUERY_KEYS } from '../constants/queryKeys';
import { getAuthService } from '../services/authService';
import type { Department } from '../types/department';

export default function useDepartments() {
    const query = useQuery<Department[]>({
        queryKey: AUTH_QUERY_KEYS.departments,
        queryFn: () => getAuthService().getDepartments(),
        staleTime: 5 * 60 * 1000,
    });

    return {
        departments: query.data ?? [],
        isLoading: query.isLoading,
        isFetching: query.isFetching,
        isError: query.isError,
        error: query.error,
        refetch: query.refetch,
    };
}
