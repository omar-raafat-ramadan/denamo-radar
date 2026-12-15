'use client';

import { useMemo } from 'react';

import type { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';

import { AUTH_STORAGE_KEYS } from '@/modules/auth/constants/storageKeys';
import type { AuthSession } from '@/modules/auth/types/session';
import { env } from '@/core/env';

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

/**
 * Shared Axios instance for Radar API calls.
 * Attaches the current access token when a client-side session exists.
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

        instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
            const token = readAccessToken();
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        });

        instance.interceptors.response.use(
            (response: AxiosResponse) => response,
            (error: AxiosError) => Promise.reject(error instanceof Error ? error : new Error('An unknown error occurred'))
        );

        return instance;
    }, []);

    return { axiosInstance };
}
