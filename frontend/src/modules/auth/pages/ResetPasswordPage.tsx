'use client';

import type { JSX } from 'react';

import AuthLayout from '../components/AuthLayout';
import ResetPasswordContainer from '../containers/ResetPasswordContainer';
import useAuthLocale from '../hooks/useAuthLocale';

export default function ResetPasswordPage(): JSX.Element {
    const { t } = useAuthLocale();

    return (
        <AuthLayout title={t.resetPassword.title} description={t.resetPassword.description}>
            <ResetPasswordContainer />
        </AuthLayout>
    );
}
