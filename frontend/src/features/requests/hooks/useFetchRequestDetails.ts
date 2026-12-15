import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { UseGetResult } from '@/core/http/types/UseGetResult';

import { getMockRequestDetails } from '../functions/mockRequestStore';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestDetails } from '../types/RequestDetails';
import type { RequestDetailsResponse } from '../types/RequestDetailsResponse';

/** Serve dummy data through `useGet`'s cache without hitting the network until the API is ready. */
export const isUsingDummyRequestDetails = true;

type UseFetchRequestDetailsParams = {
    id: string;
    keys?: string[];
    enabled?: boolean;
};

type UseFetchRequestDetailsReturn = UseGetResult<RequestDetailsResponse, ErrorResponse> & {
    request: RequestDetails | null;
    isNotFound: boolean;
    showLoader: boolean;
};

export function getRequestDetailsQueryKey(id: string): string[] {
    return [requestsRoutes.api.details(id)];
}

export default function useFetchRequestDetails({ id, keys, enabled = true }: UseFetchRequestDetailsParams): UseFetchRequestDetailsReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const mockDetails = isUsingDummyRequestDetails ? getMockRequestDetails(id) : null;

    const result = useGet<RequestDetailsResponse, ErrorResponse>(requestsRoutes.api.details(id), {
        keys: keys ?? getRequestDetailsQueryKey(id),
        enabled: enabled && !isUsingDummyRequestDetails,
        initialData: mockDetails ? { data: mockDetails } : undefined,
    });

    const request = result.response?.data ?? null;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return {
        request,
        isNotFound: !request && (isUsingDummyRequestDetails || result.isError),
        ...result,
        showLoader: !isUsingDummyRequestDetails && (result.isLoading || result.isFetching || result.isRefetching || result.isPending),
    };
}
