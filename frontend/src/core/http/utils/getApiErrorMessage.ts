import type { AxiosError } from 'axios';

import type { ErrorResponse } from '@/core/http/types/ErrorResponse';

const STATUS_MESSAGES: Record<number, string> = {
    400: 'Invalid request. Please check your input and try again.',
    401: 'Your session has expired. Please sign in again.',
    403: 'You do not have permission to perform this action.',
    404: 'The requested item could not be found.',
    409: 'This action conflicts with an existing record.',
    422: 'Please check the highlighted fields and try again.',
    429: 'Too many requests. Please wait a moment and try again.',
};

const TECHNICAL_MESSAGE_PATTERN =
    /^(request failed with status code \d+|network error|timeout of \d+ms exceeded|canceled|aborted)$/i;

const TRANSLATION_KEY_PATTERN = /^(messages|errors)\.[A-Za-z0-9_.]+$/;

function isReadableMessage(value: string): boolean {
    const trimmed = value.trim();
    return trimmed.length > 0 && !TECHNICAL_MESSAGE_PATTERN.test(trimmed) && !TRANSLATION_KEY_PATTERN.test(trimmed);
}

/** Prefer an API message, and fall back when the API returned a raw translation key. */
export function readableApiMessage(message: string | undefined | null, fallback: string): string {
    if (typeof message === 'string' && isReadableMessage(message)) return message.trim();
    return fallback;
}

type ApiErrorBody = ErrorResponse & {
    message?: string | string[];
    errors?: Array<string | { message?: string }>;
};

export function getApiErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
    if (typeof error === 'string' && isReadableMessage(error)) {
        return error.trim();
    }

    if (!error || typeof error !== 'object') return fallback;

    const axiosError = error as AxiosError<ApiErrorBody>;
    const data = axiosError.response?.data;

    if (data && typeof data === 'object') {
        if ('message' in data) {
            if (Array.isArray(data.message) && data.message.length > 0) {
                const cleaned = data.message
                    .filter((item): item is string => typeof item === 'string' && isReadableMessage(item))
                    .map((item) => item.trim());
                if (cleaned.length > 0) return cleaned.join('. ');
            }
            if (typeof data.message === 'string' && data.message.trim().length > 0) {
                if (isReadableMessage(data.message)) return data.message.trim();
            }
        }

        if (Array.isArray(data.errors) && data.errors.length > 0) {
            const messages = data.errors
                .map((item) => (typeof item === 'string' ? item : item?.message))
                .filter((msg): msg is string => typeof msg === 'string' && isReadableMessage(msg))
                .map((msg) => msg.trim());
            if (messages.length > 0) return messages.join('. ');
        }
    }

    if (axiosError.code === 'ERR_NETWORK') {
        return 'Unable to connect to the server. Please check your internet connection and try again.';
    }

    if (axiosError.code === 'ECONNABORTED' || axiosError.code === 'ETIMEDOUT') {
        return 'The request timed out. Please try again.';
    }

    const status = axiosError.response?.status;
    if (status) {
        if (STATUS_MESSAGES[status]) return STATUS_MESSAGES[status];
        if (status >= 500) return 'A server error occurred. Please try again in a moment.';
    }

    if (
        typeof axiosError.message === 'string' &&
        axiosError.message.trim().length > 0 &&
        !TECHNICAL_MESSAGE_PATTERN.test(axiosError.message.trim())
    ) {
        return axiosError.message.trim();
    }

    return fallback;
}
