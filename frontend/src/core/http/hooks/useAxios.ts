'use client';

import type { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';

import { env } from '@/core/env';
import { getStoredLocale } from '@/i18n/LocaleProvider';
import { AUTH_ROUTES } from '@/modules/auth/routes/authRoutes';
import { persistStoredSession, readAccessToken } from '@/modules/auth/utils/sessionStorage';

type UseAxiosReturn = {
    axiosInstance: AxiosInstance;
};

let sharedAxiosInstance: AxiosInstance | null = null;

export function getSharedAxiosInstance(): AxiosInstance {
    if (sharedAxiosInstance) return sharedAxiosInstance;

    const instance = axios.create({
        baseURL: env.apiBaseUrl,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
    });

    instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
        const token = readAccessToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        config.headers['Accept-Language'] = getStoredLocale();
        return config;
    });

    instance.interceptors.response.use(
        (response: AxiosResponse) => response,
        (error: AxiosError) => {
            if (error.response?.status === 401 && typeof window !== 'undefined') {
                const requestUrl = error.config?.url ?? '';
                const isAuthCall = requestUrl.startsWith('/auth/') && !requestUrl.includes('/auth/me');
                if (!isAuthCall && readAccessToken()) {
                    persistStoredSession(null);
                    if (!window.location.pathname.startsWith(AUTH_ROUTES.login)) {
                        window.location.replace(AUTH_ROUTES.login);
                    }
                }
            }
            return Promise.reject(error instanceof Error ? error : new Error('An unknown error occurred'));
        }
    );

    sharedAxiosInstance = instance;
    return instance;
}

/**
 * Shared Axios instance for Radar API calls.
 * Attaches the current access token and clears expired sessions on 401.
 */
export default function useAxios(): UseAxiosReturn {
    const axiosInstance = getSharedAxiosInstance();
    return { axiosInstance };
}
