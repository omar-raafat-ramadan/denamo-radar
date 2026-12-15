export type UseGetOptions<TData = unknown, TError = unknown> = {
    keys?: Array<string | number>;
    queryParams?: Record<string, unknown>;
    enabled?: boolean;
    clearOnUnmount?: boolean;
    refetchInterval?: number | false;
    refetchOnWindowFocus?: boolean;
    staleTime?: number;
    keepPreviousData?: boolean;
    initialData?: TData;
    showErrorToast?: boolean;
    onSuccess?: (data: TData) => void;
    onError?: (error: TError) => void;
};
