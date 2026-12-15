'use client';

import type { JSX } from 'react';

import ResetPasswordForm from '../components/ResetPasswordForm';
import useResetPassword from '../hooks/useResetPassword';

export default function ResetPasswordContainer(): JSX.Element {
    const {
        form,
        isSubmitting,
        requirementState,
        tokenError,
        errorMessage,
        onSubmit,
        t,
    } = useResetPassword();

    return (
        <ResetPasswordForm
            form={form}
            isSubmitting={isSubmitting}
            requirementState={requirementState}
            tokenError={tokenError}
            errorMessage={errorMessage}
            onSubmit={onSubmit}
            labels={{
                passwordLabel: t.resetPassword.passwordLabel,
                passwordPlaceholder: t.resetPassword.passwordPlaceholder,
                confirmLabel: t.resetPassword.confirmLabel,
                confirmPlaceholder: t.resetPassword.confirmPlaceholder,
                submit: t.resetPassword.submit,
                requestNewLink: t.resetPassword.requestNewLink,
                backToLogin: t.common.backToLogin,
                requirementsTitle: t.createPassword.requirements.title,
                requirements: {
                    minLength: t.createPassword.requirements.minLength,
                    uppercase: t.createPassword.requirements.uppercase,
                    lowercase: t.createPassword.requirements.lowercase,
                    number: t.createPassword.requirements.number,
                    special: t.createPassword.requirements.special,
                },
            }}
        />
    );
}
