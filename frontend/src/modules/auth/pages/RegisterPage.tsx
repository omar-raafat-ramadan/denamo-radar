'use client';

import type { JSX } from 'react';

import AuthLayout from '../components/AuthLayout';
import LoginShowcase from '../components/LoginShowcase';
import RegisterContainer from '../containers/RegisterContainer';
import useAuthLocale from '../hooks/useAuthLocale';

export default function RegisterPage(): JSX.Element {
    const { t } = useAuthLocale();

    return (
        <AuthLayout
            title={t.register.title}
            description={t.register.description}
            showcase={<LoginShowcase />}
        >
            <RegisterContainer />
        </AuthLayout>
    );
}
