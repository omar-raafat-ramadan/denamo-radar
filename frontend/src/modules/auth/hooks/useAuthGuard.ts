'use client';

import { useEffect, useRef } from 'react';

import useNavigation from '@/core/navigation/hooks/useNavigation';

import { AUTH_ROUTES } from '../routes/authRoutes';
import useAuth from './useAuth';

type UseAuthGuardOptions = {
    redirectTo?: string;
};

export default function useAuthGuard(options: UseAuthGuardOptions = {}) {
    const { redirectTo = AUTH_ROUTES.login } = options;
    const { isAuthenticated, isInitialized, isLoading } = useAuth();
    const { pathname, replace } = useNavigation();
    const hasRedirectedRef = useRef(false);

    useEffect(() => {
        if (!isInitialized || isLoading) return;
        if (!isAuthenticated) {
            if (!hasRedirectedRef.current && pathname !== redirectTo) {
                hasRedirectedRef.current = true;
                replace(redirectTo);
            }
            return;
        }
        hasRedirectedRef.current = false;
    }, [isAuthenticated, isInitialized, isLoading, pathname, redirectTo, replace]);

    return {
        isAuthenticated,
        isInitialized,
        isLoading,
        canRender: isInitialized && !isLoading && isAuthenticated,
        isChecking: !isInitialized || isLoading,
    };
}

export function useGuestGuard(options: UseAuthGuardOptions = {}) {
    const { redirectTo = AUTH_ROUTES.home } = options;
    const { isAuthenticated, isInitialized, isLoading } = useAuth();
    const { pathname, replace } = useNavigation();
    const hasRedirectedRef = useRef(false);

    useEffect(() => {
        if (!isInitialized || isLoading) return;
        if (isAuthenticated) {
            if (!hasRedirectedRef.current && pathname !== redirectTo) {
                hasRedirectedRef.current = true;
                replace(redirectTo);
            }
            return;
        }
        hasRedirectedRef.current = false;
    }, [isAuthenticated, isInitialized, isLoading, pathname, redirectTo, replace]);

    return {
        isAuthenticated,
        isInitialized,
        isLoading,
        canRender: isInitialized && !isLoading && !isAuthenticated,
        isChecking: !isInitialized || isLoading,
    };
}
