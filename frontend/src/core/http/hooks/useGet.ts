'use client';

import { useEffect, useRef } from 'react';

import { keepPreviousData as keepPreviousDataFn, skipToken, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';

import { appConfig } from '@/config/appConfig';
import { cleanObject } from '@/core/helpers';
import { queryClient } from '@/core/http/config';
import type { UseGetOptions } from '@/core/http/types/UseGetOptions';
import type { UseGetResult } from '@/core/http/types/UseGetResult';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';

import useAxios from './useAxios';

/**
 * Generic GET hook.
 * Fixes from Gear: errors are thrown (not swallowed), no clearOnRefetch loops,
 * stable query keys, optional error toasts, exposes refetch.
 */
export default function useGet<TData = unknown, TError = unknown>(
    url: string | null,
    {
        keys,
        queryParams,
        enabled = true,
        clearOnUnmount = appConfig.http.get.clearOnUnmount,
        refetchInterval = false,
        refetchOnWindowFocus = appConfig.http.get.refetchOnWindowFocus,
        staleTime,
        keepPreviousData = false,
        initialData,
        showErrorToast = true,
        onSuccess,
        onError,
    }: UseGetOptions<TData, TError> = {}
): UseGetResult<TData, TError> {
    const { axiosInstance } = useAxios();
    const params = cleanObject(queryParams);
    const queryKey = keys ?? [url, params];
    const queryKeyHash = JSON.stringify(queryKey);
    const queryKeyRef = useRef(queryKey);
    useEffect(() => {
        queryKeyRef.current = queryKey;
    });

    const query = useQuery({
        queryKey,
        queryFn: url
            ? async (): Promise<TData> => {
                try {
                    const res = await axiosInstance.get<TData>(url, { params });
                    return res.data;
                } catch (err) {
                    if (showErrorToast) {
                        toast.error(getApiErrorMessage(err));
                    }
                    throw err;
                }
            }
            : skipToken,
        enabled: Boolean(url) && enabled,
        refetchInterval,
        refetchOnWindowFocus,
        staleTime,
        placeholderData: keepPreviousData ? keepPreviousDataFn : undefined,
        initialData,
        retry: appConfig.http.get.retryCount,
    });

    useEffect(() => {
        if (query.isSuccess && query.data !== undefined) {
            onSuccess?.(query.data);
        }
        // Callbacks are intentionally latest-invocation only
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [query.isSuccess, query.dataUpdatedAt]);

    useEffect(() => {
        if (query.isError) {
            onError?.(query.error as TError);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [query.isError, query.errorUpdatedAt]);

    useEffect(() => {
        if (!clearOnUnmount) return undefined;

        return (): void => {
            void queryClient.removeQueries({ queryKey: queryKeyRef.current, exact: true });
        };
    }, [clearOnUnmount, queryKeyHash]);

    return {
        response: query.data,
        error: (query.error as TError) ?? null,
        isLoading: query.isLoading,
        isFetching: query.isFetching,
        isRefetching: query.isRefetching,
        isFetched: query.isFetched,
        isPending: query.isPending,
        isSuccess: query.isSuccess,
        isPaused: query.isPaused,
        isStale: query.isStale,
        isError: query.isError,
        refetch: (): void => {
            void query.refetch();
        },
    };
}
