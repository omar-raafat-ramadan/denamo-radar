import type { AxiosError } from 'axios';

import type { ErrorResponse } from '@/core/http/types/ErrorResponse';

export function getApiErrorMessage(error: unknown, fallback = 'Something went wrong'): string {
    if (!error || typeof error !== 'object') return fallback;

    const axiosError = error as AxiosError<ErrorResponse & { message?: string | string[] }>;
    const data = axiosError.response?.data;

    if (data && typeof data === 'object' && 'message' in data) {
        if (Array.isArray(data.message) && data.message.length > 0) {
            return data.message.join('. ');
        }
        if (typeof data.message === 'string' && data.message.trim().length > 0) {
            return data.message;
        }
    }

    if (axiosError.message) return axiosError.message;

    return fallback;
}
