'use client';

import { useState } from 'react';

import { useMutation } from '@tanstack/react-query';
import type { AxiosError, Method } from 'axios';
import { snakeCase } from 'change-case/keys';
import { toast } from 'sonner';

import { cleanObject } from '@/core/helpers';
import { queryClient } from '@/core/http/config';
import type { MutationVars } from '@/core/http/types/MutationVars';
import type { UseMutationOptionsBase } from '@/core/http/types/UseMutationOptions';
import type { UseMutationResultBase } from '@/core/http/types/UseMutationResult';
import type { ValidationError } from '@/core/http/types/ValidationError';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';

import useAxios from './useAxios';

type CreateMutationHookOptions = {
    method: Extract<Method, 'post' | 'put' | 'patch' | 'delete'>;
};

function extractValidationErrors(data: unknown): ValidationError[] {
    if (!data || typeof data !== 'object') return [];
    const errors = (data as { errors?: ValidationError[] }).errors;
    return Array.isArray(errors) ? errors : [];
}

/**
 * Factory for POST/PUT/PATCH/DELETE hooks.
 * Fixes from Gear: no hardcoded audit-log invalidation; snake_case opt-in;
 * optional error toasts; shared validation-error handling.
 */
export function createMutationHook({ method }: CreateMutationHookOptions) {
    return function useMutationHook<TData = unknown, TVars = unknown, TError = unknown>(
        url: string,
        {
            onInitialize,
            onSuccess,
            onError,
            onSettled,
            invalidateKeys = [],
            snakeCaseBody = false,
            showErrorToast = true,
        }: UseMutationOptionsBase<TData, TError> = {}
    ): UseMutationResultBase<TData, TVars, TError> {
        const { axiosInstance } = useAxios();
        const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
        const [error, setError] = useState<TError | null>(null);

        const mutation = useMutation<TData, AxiosError<TError>, MutationVars<TVars>>({
            mutationKey: [method, url],
            mutationFn: async ({ payload }) => {
                const cleaned = cleanObject(payload as Record<string, unknown>);
                const body = snakeCaseBody ? snakeCase(cleaned ?? {}) : cleaned;

                if (method === 'delete') {
                    const res = await axiosInstance.delete<TData>(url, { data: body });
                    return res.data;
                }

                const res = await axiosInstance.request<TData>({
                    url,
                    method,
                    data: body,
                });
                return res.data;
            },
            onMutate: () => {
                onInitialize?.();
            },
            onSuccess: (data) => {
                onSuccess?.(data);
                invalidateKeys.forEach((key) => {
                    void queryClient.invalidateQueries({ queryKey: key });
                });
                setValidationErrors([]);
                setError(null);
            },
            onError: (err) => {
                const responseData = err.response?.data ?? null;
                const nextValidationErrors = extractValidationErrors(responseData);
                const statusCode = err.response?.status;

                if (statusCode === 429) {
                    toast.error(getApiErrorMessage(err, 'Too many requests. Please wait a moment and try again.'));
                } else if (showErrorToast && statusCode !== 422) {
                    toast.error(getApiErrorMessage(err));
                }

                onError?.(responseData, nextValidationErrors, statusCode);

                if (statusCode === 422) {
                    setValidationErrors(nextValidationErrors);
                    setError(null);
                } else {
                    setValidationErrors([]);
                    setError(responseData);
                }
            },
            onSettled: () => {
                onSettled?.();
            },
        });

        return {
            submit: mutation.mutate,
            isError: mutation.isError,
            isIdle: mutation.isIdle,
            isSuccess: mutation.isSuccess,
            isPending: mutation.isPending,
            reset: (): void => {
                mutation.reset();
                setValidationErrors([]);
                setError(null);
            },
            validationErrors,
            error,
        };
    };
}
