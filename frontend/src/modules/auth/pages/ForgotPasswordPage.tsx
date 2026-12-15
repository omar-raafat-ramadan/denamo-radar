'use client';

import type { JSX } from 'react';

import AuthLayout from '../components/AuthLayout';
import ForgotPasswordContainer from '../containers/ForgotPasswordContainer';
import useAuthLocale from '../hooks/useAuthLocale';

export default function ForgotPasswordPage(): JSX.Element {
    const { t } = useAuthLocale();

    return (
        <AuthLayout title={t.forgotPassword.title} description={t.forgotPassword.description}>
            <ForgotPasswordContainer />
        </AuthLayout>
    );
}
