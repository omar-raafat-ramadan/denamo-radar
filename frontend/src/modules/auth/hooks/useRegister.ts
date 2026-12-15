'use client';

import { useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { appConfig } from '@/config/appConfig';
import useAsyncSubmit from '@/core/hooks/useAsyncSubmit';
import useNavigation from '@/core/navigation/hooks/useNavigation';

import { REGISTER_DEFAULT_VALUES } from '../constants/defaultValues';
import { AUTH_ROUTES } from '../routes/authRoutes';
import { getAuthService } from '../services/authService';
import type { RegisterFormValues } from '../types/auth';
import { isAuthApiError } from '../utils/errors';
import { registerSchema } from '../utils/validation';
import useAuthLocale from './useAuthLocale';
import useDepartments from './useDepartments';
import useRegistrationContext from './useRegistrationContext';

export default function useRegister() {
    const { t } = useAuthLocale();
    const { push } = useNavigation();
    const { saveContext } = useRegistrationContext();
    const {
        departments,
        isLoading: isDepartmentsLoading,
        isError: isDepartmentsError,
        error: departmentsError,
    } = useDepartments();
    const { isSubmitting, run } = useAsyncSubmit<[RegisterFormValues]>();

    useEffect(() => {
        if (!isDepartmentsError) return;
        toast.error(isAuthApiError(departmentsError) ? departmentsError.message : t.errors.unexpected);
    }, [departmentsError, isDepartmentsError, t.errors.unexpected]);

    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: REGISTER_DEFAULT_VALUES,
        mode: appConfig.formValidation.mode,
    });

    const onSubmit = run(async (values: RegisterFormValues): Promise<void> => {
        try {
            const response = await getAuthService().register({
                name: values.name,
                email: values.email,
                departmentId: values.departmentId,
            });

            saveContext({
                email: response.email,
            });

            toast.success(t.register.success);
            push(AUTH_ROUTES.checkEmail);
        } catch (error) {
            if (isAuthApiError(error) && error.field) {
                form.setError(error.field as keyof RegisterFormValues, { message: error.message });
            }
            toast.error(isAuthApiError(error) ? error.message : t.errors.unexpected);
        }
    });

    return {
        form,
        departments,
        isDepartmentsLoading,
        isSubmitting,
        onSubmit,
        t,
    };
}
