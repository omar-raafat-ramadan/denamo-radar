'use client';

import type { JSX } from 'react';

import AuthLayout from '../components/AuthLayout';
import LoginShowcase from '../components/LoginShowcase';
import LoginContainer from '../containers/LoginContainer';
import useAuthLocale from '../hooks/useAuthLocale';

export default function LoginPage(): JSX.Element {
    const { t } = useAuthLocale();

    return (
        <AuthLayout
            title={t.login.title}
            description={t.login.description}
            showcase={<LoginShowcase />}
        >
            <LoginContainer />
        </AuthLayout>
    );
}
