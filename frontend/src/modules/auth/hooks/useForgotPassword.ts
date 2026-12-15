'use client';

import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { appConfig } from '@/config/appConfig';
import useAsyncSubmit from '@/core/hooks/useAsyncSubmit';

import { FORGOT_PASSWORD_DEFAULT_VALUES } from '../constants/defaultValues';
import { getAuthService } from '../services/authService';
import type { ForgotPasswordFormValues } from '../types/auth';
import { isAuthApiError } from '../utils/errors';
import { forgotPasswordSchema } from '../utils/validation';
import useAuthLocale from './useAuthLocale';

export default function useForgotPassword() {
    const { t, interpolate } = useAuthLocale();
    const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { isSubmitting, run } = useAsyncSubmit<[ForgotPasswordFormValues]>();

    const form = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: FORGOT_PASSWORD_DEFAULT_VALUES,
        mode: appConfig.formValidation.mode,
    });

    const onSubmit = run(async (values: ForgotPasswordFormValues): Promise<void> => {
        setErrorMessage(null);

        try {
            await getAuthService().forgotPassword({ email: values.email });
            setSubmittedEmail(values.email);
            toast.success(t.forgotPassword.successToast);
        } catch (error) {
            const message = isAuthApiError(error) ? error.message : t.errors.unexpected;
            setErrorMessage(message);
            toast.error(message);
        }
    });

    function resetSubmission(): void {
        setSubmittedEmail(null);
        setErrorMessage(null);
        form.reset(FORGOT_PASSWORD_DEFAULT_VALUES);
    }

    const successDescription = submittedEmail
        ? interpolate(t.forgotPassword.successDescription, { email: submittedEmail })
        : '';

    return {
        form,
        isSubmitting,
        isSuccess: Boolean(submittedEmail),
        submittedEmail,
        successDescription,
        errorMessage,
        onSubmit,
        resetSubmission,
        t,
    };
}
