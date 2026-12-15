import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { UseGetResult } from '@/core/http/types/UseGetResult';

import { getMockUserList } from '../functions/getMockUserList';
import { usersQueryKey, usersRoutes } from '../routes/usersRoutes';
import type { UserListItem } from '../types/User';
import type { UsersResponse } from '../types/UsersResponse';

/** Serve dummy data through `useGet`'s cache without hitting the network until the API is ready. */
export const isUsingDummyUsers = true;

type UseFetchUsersReturn = UseGetResult<UsersResponse, ErrorResponse> & {
    users: UserListItem[];
    showLoader: boolean;
};

export default function useFetchUsers(): UseFetchUsersReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const result = useGet<UsersResponse, ErrorResponse>(usersRoutes.api.base(), {
        keys: usersQueryKey,
        enabled: !isUsingDummyUsers,
        initialData: isUsingDummyUsers ? { data: getMockUserList() } : undefined,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return {
        ...result,
        users: result.response?.data ?? [],
        showLoader: !isUsingDummyUsers && (result.isLoading || result.isPending),
    };
}
