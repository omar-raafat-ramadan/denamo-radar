'use client';

import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { appConfig } from '@/config/appConfig';
import useAsyncSubmit from '@/core/hooks/useAsyncSubmit';
import useNavigation from '@/core/navigation/hooks/useNavigation';

import { RESET_PASSWORD_DEFAULT_VALUES } from '../constants/defaultValues';
import { AuthErrorCode } from '../enums/AuthErrorCode';
import { AUTH_ROUTES } from '../routes/authRoutes';
import { getAuthService } from '../services/authService';
import type { ResetPasswordFormValues } from '../types/auth';
import { isAuthApiError } from '../utils/errors';
import { resetPasswordSchema } from '../utils/validation';
import useAuthLocale from './useAuthLocale';
import usePasswordRequirements from './usePasswordRequirements';

export default function useResetPassword() {
    const { t } = useAuthLocale();
    const { searchParams, replace } = useNavigation();
    const token = searchParams.get('token')?.trim() ?? '';
    const [tokenError, setTokenError] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { isSubmitting, run } = useAsyncSubmit<[ResetPasswordFormValues]>();

    const form = useForm<ResetPasswordFormValues>({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: RESET_PASSWORD_DEFAULT_VALUES,
        mode: appConfig.formValidation.mode,
    });

    const requirementState = usePasswordRequirements(form.control, 'password');

    const onSubmit = run(async (values: ResetPasswordFormValues): Promise<void> => {
        if (!token) return;
        setErrorMessage(null);
        setTokenError(null);

        try {
            await getAuthService().resetPassword({
                token,
                password: values.password,
                confirmPassword: values.confirmPassword,
            });
            toast.success(t.resetPassword.success);
            replace(AUTH_ROUTES.login);
        } catch (error) {
            if (isAuthApiError(error)) {
                if (error.code === AuthErrorCode.EXPIRED_TOKEN) {
                    setTokenError(t.resetPassword.expiredToken);
                    toast.error(t.resetPassword.expiredToken);
                    return;
                }
                if (error.code === AuthErrorCode.TOKEN_ALREADY_USED) {
                    setTokenError(t.resetPassword.usedToken);
                    toast.error(t.resetPassword.usedToken);
                    return;
                }
                if (error.code === AuthErrorCode.INVALID_TOKEN) {
                    setTokenError(t.resetPassword.invalidToken);
                    toast.error(t.resetPassword.invalidToken);
                    return;
                }
                if (error.field) {
                    form.setError(error.field as keyof ResetPasswordFormValues, {
                        message: error.message,
                    });
                }
                setErrorMessage(error.message);
                toast.error(error.message);
            } else {
                setErrorMessage(t.errors.unexpected);
                toast.error(t.errors.unexpected);
            }
        }
    });

    return {
        form,
        token,
        hasToken: Boolean(token),
        isSubmitting,
        requirementState,
        tokenError: !token ? t.resetPassword.missingToken : tokenError,
        errorMessage,
        onSubmit,
        t,
    };
}
