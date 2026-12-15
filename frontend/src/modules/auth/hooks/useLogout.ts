'use client';

import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import useAsyncSubmit from '@/core/hooks/useAsyncSubmit';
import useNavigation from '@/core/navigation/hooks/useNavigation';

import { AUTH_QUERY_KEYS } from '../constants/queryKeys';
import { AuthErrorCode } from '../enums/AuthErrorCode';
import { AUTH_ROUTES } from '../routes/authRoutes';
import { getAuthService } from '../services/authService';
import { isAuthApiError } from '../utils/errors';
import useAuth from './useAuth';
import useAuthLocale from './useAuthLocale';

export default function useLogout() {
    const { t } = useAuthLocale();
    const { resetAuth } = useAuth();
    const { replace } = useNavigation();
    const queryClient = useQueryClient();
    const { isSubmitting: isLoggingOut, run } = useAsyncSubmit();

    const logout = run(async (): Promise<void> => {
        let hadUnexpectedError = false;
        let errorMessage: string | null = null;

        try {
            await queryClient.cancelQueries({ queryKey: AUTH_QUERY_KEYS.currentUser });
            await queryClient.cancelQueries({ queryKey: AUTH_QUERY_KEYS.session });
            await getAuthService().logout();
        } catch (error) {
            const isAlreadyExpired =
                isAuthApiError(error) &&
                (error.status === 401 || error.code === AuthErrorCode.SESSION_EXPIRED);
            if (!isAlreadyExpired) {
                hadUnexpectedError = true;
                errorMessage = isAuthApiError(error) ? error.message : t.logout.error;
            }
        } finally {
            resetAuth();
            queryClient.removeQueries({ queryKey: AUTH_QUERY_KEYS.currentUser });
            queryClient.removeQueries({ queryKey: AUTH_QUERY_KEYS.session });

            if (hadUnexpectedError && errorMessage) {
                toast.error(errorMessage);
            } else {
                toast.success(t.logout.success);
            }

            replace(AUTH_ROUTES.login);
        }
    });

    return {
        logout,
        isLoggingOut,
        t,
    };
}
