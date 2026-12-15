'use client';

import type { JSX } from 'react';

import AuthLayout from '../components/AuthLayout';
import VerifyEmailContainer from '../containers/VerifyEmailContainer';
import useAuthLocale from '../hooks/useAuthLocale';

export default function VerifyEmailPage(): JSX.Element {
    const { t } = useAuthLocale();

    return (
        <AuthLayout title={t.verifyEmail.title}>
            <VerifyEmailContainer />
        </AuthLayout>
    );
}
