import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { UseGetResult } from '@/core/http/types/UseGetResult';

import { getMockReasons } from '../functions/mockReasonStore';
import { reasonsQueryKey, reasonsRoutes } from '../routes/reasonsRoutes';
import type { Reason, ReasonsResponse } from '../types/Reason';

/** Serve dummy data through `useGet`'s cache without hitting the network until the API is ready. */
export const isUsingDummyReasons = true;

type UseFetchReasonsReturn = UseGetResult<ReasonsResponse, ErrorResponse> & {
    reasons: Reason[];
    showLoader: boolean;
};

export default function useFetchReasons(): UseFetchReasonsReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const result = useGet<ReasonsResponse, ErrorResponse>(reasonsRoutes.api.base(), {
        keys: reasonsQueryKey,
        enabled: !isUsingDummyReasons,
        initialData: isUsingDummyReasons ? { data: getMockReasons() } : undefined,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return {
        ...result,
        reasons: result.response?.data ?? [],
        showLoader: !isUsingDummyReasons && (result.isLoading || result.isPending),
    };
}
