'use client';

import type { JSX } from 'react';

import AuthLayout from '../components/AuthLayout';
import CheckEmailContainer from '../containers/CheckEmailContainer';
import useAuthLocale from '../hooks/useAuthLocale';

export default function CheckEmailPage(): JSX.Element {
    const { t } = useAuthLocale();

    return (
        <AuthLayout title={t.checkEmail.title}>
            <CheckEmailContainer />
        </AuthLayout>
    );
}
