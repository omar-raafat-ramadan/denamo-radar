'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { appConfig } from '@/config/appConfig';
import useAsyncSubmit from '@/core/hooks/useAsyncSubmit';
import useNavigation from '@/core/navigation/hooks/useNavigation';

import { LOGIN_DEFAULT_VALUES } from '../constants/defaultValues';
import { AUTH_QUERY_KEYS } from '../constants/queryKeys';
import { AUTH_ROUTES } from '../routes/authRoutes';
import { getAuthService } from '../services/authService';
import type { LoginFormValues } from '../types/auth';
import { isAuthApiError } from '../utils/errors';
import { loginSchema } from '../utils/validation';
import useAuth from './useAuth';
import useAuthLocale from './useAuthLocale';

export default function useLogin() {
    const { t } = useAuthLocale();
    const { replace } = useNavigation();
    const { setSession } = useAuth();
    const queryClient = useQueryClient();
    const { isSubmitting, run } = useAsyncSubmit<[LoginFormValues]>();

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: LOGIN_DEFAULT_VALUES,
        mode: appConfig.formValidation.mode,
    });

    const onSubmit = run(async (values: LoginFormValues): Promise<void> => {
        try {
            const response = await getAuthService().login({
                email: values.email,
                password: values.password,
            });

            queryClient.setQueryData(AUTH_QUERY_KEYS.currentUser, response.session.user);
            setSession(response.session);
            toast.success(t.login.success);
            replace(AUTH_ROUTES.home);
        } catch (error) {
            toast.error(isAuthApiError(error) ? error.message : t.errors.unexpected);
        }
    });

    return {
        form,
        isSubmitting,
        onSubmit,
        t,
    };
}
