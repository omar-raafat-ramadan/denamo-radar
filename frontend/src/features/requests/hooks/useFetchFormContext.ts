'use client';

import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import { Permission } from '@/modules/auth/enums/Permission';
import usePermission from '@/modules/auth/hooks/usePermission';

import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestFormContext } from '../types/RequestDetails';

export default function useFetchFormContext() {
    const { hasPermission } = usePermission();
    const enabled = hasPermission(Permission.REQUESTS_CREATE);

    const query = useGet<RequestFormContext, ErrorResponse>(requestsRoutes.api.formContext(), {
        keys: ['requests', 'form-context'],
        enabled,
        staleTime: 60_000,
    });

    return {
        ...query,
        formContext: query.response ?? null,
    };
}
