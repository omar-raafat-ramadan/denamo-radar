'use client';

import dayjs from 'dayjs';

import { appConfig } from '@/config/appConfig';

export default function useFormatDate(): {
    formatDate: (value?: string | Date | null, format?: string) => string;
    formatDateTime: (value?: string | Date | null) => string;
    formatTime: (value?: string | Date | null) => string;
} {
    function formatDate(value?: string | Date | null, format = appConfig.formatter.date): string {
        if (!value) return '';
        return dayjs(value).format(format);
    }

    function formatDateTime(value?: string | Date | null): string {
        return formatDate(value, appConfig.formatter.dateTime);
    }

    function formatTime(value?: string | Date | null): string {
        return formatDate(value, appConfig.formatter.time);
    }

    return { formatDate, formatDateTime, formatTime };
}
