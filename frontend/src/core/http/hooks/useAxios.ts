'use client';

import { useMemo } from 'react';

import type { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';

import { env } from '@/core/env';
import { AUTH_STORAGE_KEYS } from '@/modules/auth/constants/storageKeys';
import { AUTH_ROUTES } from '@/modules/auth/routes/authRoutes';
import type { AuthSession } from '@/modules/auth/types/session';

type UseAxiosReturn = {
    axiosInstance: AxiosInstance;
};

function readAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    try {
        const raw = window.localStorage.getItem(AUTH_STORAGE_KEYS.session);
        if (!raw) return null;
        const session = JSON.parse(raw) as AuthSession;
        return session.accessToken ?? null;
    } catch {
        return null;
    }
}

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
        return config;
    });

    instance.interceptors.response.use(
        (response: AxiosResponse) => response,
        (error: AxiosError) => {
            if (error.response?.status === 401 && typeof window !== 'undefined') {
                const requestUrl = error.config?.url ?? '';
                const isAuthCall = requestUrl.startsWith('/auth/') && !requestUrl.includes('/auth/me');
                if (!isAuthCall && readAccessToken()) {
                    try {
                        window.localStorage.removeItem(AUTH_STORAGE_KEYS.session);
                    } catch {
                        // ignore
                    }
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
    const axiosInstance = useMemo(() => getSharedAxiosInstance(), []);
    return { axiosInstance };
}
