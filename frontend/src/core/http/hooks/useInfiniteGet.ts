'use client';

import { useCallback, useState } from 'react';

import { useInfiniteQuery } from '@tanstack/react-query';
import { toast } from 'sonner';

import { appConfig } from '@/config/appConfig';
import useFilters from '@/core/filters/hooks/useFilters';
import type { UseFiltersOptions } from '@/core/filters/hooks/useFilters';
import type { FilterSchema } from '@/core/filters/types/FilterSchema';
import { cleanObject } from '@/core/helpers';
import useDebouncedSearch from '@/core/hooks/useDebouncedSearch';
import type { InfiniteSearchState } from '@/core/http/types/InfiniteSearchState';
import type { PaginationResponse } from '@/core/http/types/PaginationResponse';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';

import useAxios from './useAxios';

export type UseInfiniteGetOptions<TItem, S extends FilterSchema> = {
    namespace: string;
    schema: S;
    params?: UseFiltersOptions<S>['overrides'];
    perPage?: number;
    debounceTime?: number;
    enabled?: boolean;
    idKey?: keyof TItem;
    showErrorToast?: boolean;
};

/**
 * Infinite paginated GET with debounced search — useful for Combobox/select lists.
 */
export default function useInfiniteGet<TItem, S extends FilterSchema>(
    url: string,
    {
        namespace,
        schema,
        params,
        perPage = appConfig.filter.defaultPerPage,
        debounceTime,
        enabled = true,
        idKey = 'id' as keyof TItem,
        showErrorToast = true,
    }: UseInfiniteGetOptions<TItem, S>
): InfiniteSearchState & { items: TItem[] } {
    const { axiosInstance } = useAxios();
    const { debouncedSearch, isDebouncing, handleSearchChange, resetSearch } = useDebouncedSearch({ debounceTime });

    const paramsKey = JSON.stringify(params ?? {});
    const [prevParamsKey, setPrevParamsKey] = useState(paramsKey);
    if (prevParamsKey !== paramsKey) {
        setPrevParamsKey(paramsKey);
        resetSearch();
    }

    const filters = useFilters({
        schema,
        namespace,
        overrides: {
            ...params,
            perPage,
            search: debouncedSearch || undefined,
        } as UseFiltersOptions<S>['overrides'],
    });

    const queryParams = filters.buildQueries().apiParams;

    const { data, isLoading, isPending, isFetching, isFetchingNextPage, hasNextPage, fetchNextPage } = useInfiniteQuery({
        queryKey: [namespace, paramsKey, debouncedSearch],
        enabled,
        queryFn: async ({ pageParam }): Promise<PaginationResponse<TItem>> => {
            try {
                const response = await axiosInstance.get(url, {
                    params: cleanObject({
                        ...queryParams,
                        page: pageParam,
                    }),
                });
                return response.data as PaginationResponse<TItem>;
            } catch (err) {
                if (showErrorToast) toast.error(getApiErrorMessage(err));
                throw err;
            }
        },
        initialPageParam: 1,
        getNextPageParam: (lastPage) => lastPage.meta.next_page ?? undefined,
    });

    const seenIds = new Set<unknown>();
    const items = (data?.pages.flatMap((page) => page.data) ?? []).filter((item) => {
        const id = item[idKey];
        if (seenIds.has(id)) return false;
        seenIds.add(id);
        return true;
    });

    const handleLoadMore = useCallback(() => {
        if (isFetchingNextPage || !hasNextPage) return;
        void fetchNextPage();
    }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

    const isSearchActive = isDebouncing || debouncedSearch !== '';

    return {
        items,
        showLoader: enabled && (isLoading || isPending) && items.length === 0 && !isSearchActive,
        isSearching: enabled && (isDebouncing || ((isLoading || isFetching) && !isFetchingNextPage)),
        isLoadingMore: isFetchingNextPage,
        hasMore: hasNextPage,
        handleLoadMore,
        handleSearchChange,
    };
}
