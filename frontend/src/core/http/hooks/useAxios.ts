'use client';

import { useMemo } from 'react';

import type { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import axios from 'axios';

import { env } from '@/core/env';

type UseAxiosReturn = {
    axiosInstance: AxiosInstance;
};

/**
 * Shared Axios instance for Radar API calls.
 * Auth token attachment / 401 redirects intentionally omitted until backend auth lands.
 */
export default function useAxios(): UseAxiosReturn {
    const axiosInstance = useMemo(() => {
        const instance = axios.create({
            baseURL: env.apiBaseUrl,
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
        });

        instance.interceptors.response.use(
            (response: AxiosResponse) => response,
            (error: AxiosError) => Promise.reject(error instanceof Error ? error : new Error('An unknown error occurred'))
        );

        return instance;
    }, []);

    return { axiosInstance };
}
