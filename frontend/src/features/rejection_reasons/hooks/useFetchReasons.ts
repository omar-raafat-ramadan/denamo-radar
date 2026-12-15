import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { UseGetResult } from '@/core/http/types/UseGetResult';
import type { ReasonItem } from '@/features/master-data/types/MasterData';

import { reasonsQueryKey, reasonsRoutes } from '../routes/reasonsRoutes';
import type { Reason, ReasonType } from '../types/Reason';

type UseFetchReasonsReturn = UseGetResult<ReasonItem[], ErrorResponse> & {
    reasons: Reason[];
    showLoader: boolean;
};

export default function useFetchReasons(): UseFetchReasonsReturn {
    const result = useGet<ReasonItem[], ErrorResponse>(reasonsRoutes.api.base(), {
        keys: reasonsQueryKey,
        queryParams: { includeInactive: true },
    });

    const reasons: Reason[] = (result.response ?? []).map((item) => ({
        id: item.id,
        label: item.label,
        type: item.type.toLowerCase() as ReasonType,
        isActive: item.isActive,
        updatedAt: item.updatedAt,
    }));

    return {
        ...result,
        reasons,
        showLoader: result.isLoading || result.isPending,
    };
}
