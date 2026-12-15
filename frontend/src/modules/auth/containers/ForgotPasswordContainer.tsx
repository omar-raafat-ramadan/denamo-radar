'use client';

import type { JSX } from 'react';

import ForgotPasswordForm from '../components/ForgotPasswordForm';
import useForgotPassword from '../hooks/useForgotPassword';

export default function ForgotPasswordContainer(): JSX.Element {
    const {
        form,
        isSubmitting,
        isSuccess,
        successDescription,
        errorMessage,
        onSubmit,
        resetSubmission,
        t,
    } = useForgotPassword();

    return (
        <ForgotPasswordForm
            form={form}
            isSubmitting={isSubmitting}
            isSuccess={isSuccess}
            successDescription={successDescription}
            errorMessage={errorMessage}
            onSubmit={onSubmit}
            onReset={resetSubmission}
            labels={{
                emailLabel: t.forgotPassword.emailLabel,
                emailPlaceholder: t.forgotPassword.emailPlaceholder,
                submit: t.forgotPassword.submit,
                successTitle: t.forgotPassword.successTitle,
                sendAnother: t.forgotPassword.sendAnother,
                backToLogin: t.common.backToLogin,
            }}
        />
    );
}
