import useFilters from '@/core/filters/hooks/useFilters';
import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { Meta } from '@/core/http/types/Meta';
import type { UseGetResult } from '@/core/http/types/UseGetResult';

import { filterParams as defaultFilterParams } from '../constants/filterParams';
import { buildMockRequestsResponse } from '../functions/buildMockRequestsResponse';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { Request } from '../types/Request';
import type { RequestsResponse, RequestsSummary } from '../types/RequestsResponse';

/** Serve dummy data through `useGet`'s cache without hitting the network until the API is ready. */
const isUsingDummyData = true;

type UseFetchRequestsParams = {
    namespace?: string;
    keys?: string[];
    page?: number;
    perPage?: number;
    sortBy?: string;
    orderBy?: string;
    search?: string;
    scope?: string;
    type?: string;
    status?: string;
    gearModule?: string;
    businessImpact?: string;
    statusGroup?: string;
    enabled?: boolean;
};

type UseFetchRequestsReturn = UseGetResult<RequestsResponse, ErrorResponse> & {
    requests: Request[];
    meta: Meta | null;
    summary: RequestsSummary | null;
    showLoader: boolean;
};

export default function useFetchRequests({
    namespace,
    keys,
    page,
    perPage,
    sortBy,
    orderBy,
    search,
    scope,
    type,
    status,
    gearModule,
    businessImpact,
    statusGroup,
    enabled = true,
}: UseFetchRequestsParams = {}): UseFetchRequestsReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const filters = useFilters({
        schema: defaultFilterParams,
        namespace,
        overrides: {
            page,
            perPage,
            sortBy,
            orderBy,
            search,
            scope,
            type,
            status,
            gearModule,
            businessImpact,
            statusGroup,
        },
    });

    const apiParams = filters.buildQueries().apiParams;

    const result = useGet<RequestsResponse, ErrorResponse>(requestsRoutes.api.base(), {
        keys: keys ?? [namespace ?? requestsRoutes.api.base(), ...(isUsingDummyData ? [JSON.stringify(apiParams)] : [])],
        queryParams: apiParams,
        enabled: enabled && !isUsingDummyData,
        initialData: isUsingDummyData ? buildMockRequestsResponse(apiParams) : undefined,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return {
        requests: result.response?.data ?? [],
        meta: result.response?.meta ?? null,
        summary: result.response?.summary ?? null,
        ...result,
        showLoader: result.isLoading || result.isFetching || result.isRefetching || result.isPending,
    };
}
