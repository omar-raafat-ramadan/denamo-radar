'use client';

import type { JSX } from 'react';

import LoginForm from '../components/LoginForm';
import useLogin from '../hooks/useLogin';

export default function LoginContainer(): JSX.Element {
    const { form, isSubmitting, onSubmit, t } = useLogin();

    return (
        <LoginForm
            form={form}
            isSubmitting={isSubmitting}
            onSubmit={onSubmit}
            labels={{
                emailLabel: t.login.emailLabel,
                emailPlaceholder: t.login.emailPlaceholder,
                passwordLabel: t.login.passwordLabel,
                passwordPlaceholder: t.login.passwordPlaceholder,
                forgotPasswordLink: t.login.forgotPasswordLink,
                submit: t.login.submit,
                registerPrompt: t.login.registerPrompt,
                registerLink: t.login.registerLink,
            }}
        />
    );
}
