import type { UseMutateFunction } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import type { ValidationError } from './ValidationError';

export type UseMutationResultBase<TData, TVars, TError> = {
    submit: UseMutateFunction<TData, AxiosError<TError>, { payload: TVars }>;
    isError: boolean;
    isIdle: boolean;
    isSuccess: boolean;
    isPending: boolean;
    reset: () => void;
    validationErrors: ValidationError[];
    error?: TError | null;
};
