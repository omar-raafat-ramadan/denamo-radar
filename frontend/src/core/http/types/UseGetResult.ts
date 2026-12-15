export type UseGetResult<TData = unknown, TError = unknown> = {
    response: TData | undefined;
    error: TError | null;
    isLoading: boolean;
    isFetching: boolean;
    isRefetching: boolean;
    isFetched: boolean;
    isPending: boolean;
    isSuccess: boolean;
    isPaused: boolean;
    isStale: boolean;
    isError: boolean;
    refetch: () => void;
};
