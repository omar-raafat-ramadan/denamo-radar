import type { QueryKey } from '@tanstack/react-query';

import type { ValidationError } from './ValidationError';

export type UseMutationOptionsBase<TData, TError> = {
    onInitialize?: () => void;
    onSuccess?: (data: TData) => void;
    onSettled?: () => void;
    onError?: (error: TError | null, validationErrors: ValidationError[], statusCode?: number) => void;
    invalidateKeys?: QueryKey[];
    /** When true, request body keys are converted to snake_case. Default: false. */
    snakeCaseBody?: boolean;
    showErrorToast?: boolean;
};
