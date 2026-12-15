import type { AxiosError } from 'axios';

import type { ErrorResponse } from '@/core/http/types/ErrorResponse';

export function getApiErrorMessage(error: unknown, fallback = 'Something went wrong'): string {
    if (!error || typeof error !== 'object') return fallback;

    const axiosError = error as AxiosError<ErrorResponse>;
    const data = axiosError.response?.data;

    if (data && typeof data === 'object' && 'message' in data && typeof data.message === 'string') {
        return data.message;
    }

    if (axiosError.message) return axiosError.message;

    return fallback;
}
