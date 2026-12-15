'use client';

import { useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { appConfig } from '@/config/appConfig';
import useAsyncSubmit from '@/core/hooks/useAsyncSubmit';
import useNavigation from '@/core/navigation/hooks/useNavigation';

import { CREATE_PASSWORD_DEFAULT_VALUES } from '../constants/defaultValues';
import { AUTH_ROUTES } from '../routes/authRoutes';
import { getAuthService } from '../services/authService';
import type { CreatePasswordFormValues } from '../types/auth';
import { isAuthApiError } from '../utils/errors';
import { createPasswordSchema } from '../utils/validation';
import useAuthLocale from './useAuthLocale';
import usePasswordRequirements from './usePasswordRequirements';

export default function useCreatePassword() {
    const { t } = useAuthLocale();
    const { searchParams, replace } = useNavigation();
    const token = searchParams.get('token');
    const { isSubmitting, run } = useAsyncSubmit<[CreatePasswordFormValues]>();

    const form = useForm<CreatePasswordFormValues>({
        resolver: zodResolver(createPasswordSchema),
        defaultValues: CREATE_PASSWORD_DEFAULT_VALUES,
        mode: appConfig.formValidation.mode,
    });

    const requirementState = usePasswordRequirements(form.control, 'password');

    useEffect(() => {
        if (!token) {
            toast.error(t.createPassword.missingToken);
            replace(AUTH_ROUTES.login);
        }
    }, [replace, t.createPassword.missingToken, token]);

    const onSubmit = run(async (values: CreatePasswordFormValues): Promise<void> => {
        if (!token) return;

        try {
            await getAuthService().createPassword({
                token,
                password: values.password,
                confirmPassword: values.confirmPassword,
            });
            toast.success(t.createPassword.success);
            replace(AUTH_ROUTES.login);
        } catch (error) {
            if (isAuthApiError(error) && error.field) {
                form.setError(error.field as keyof CreatePasswordFormValues, { message: error.message });
            }
            toast.error(isAuthApiError(error) ? error.message : t.errors.unexpected);
        }
    });

    return {
        form,
        token,
        isSubmitting,
        requirementState,
        hasToken: Boolean(token),
        onSubmit,
        t,
    };
}
