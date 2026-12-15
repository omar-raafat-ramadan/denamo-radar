'use client';

import type { JSX } from 'react';

import AuthLayout from '../components/AuthLayout';
import CreatePasswordContainer from '../containers/CreatePasswordContainer';
import useAuthLocale from '../hooks/useAuthLocale';

export default function CreatePasswordPage(): JSX.Element {
    const { t } = useAuthLocale();

    return (
        <AuthLayout title={t.createPassword.title} description={t.createPassword.description}>
            <CreatePasswordContainer />
        </AuthLayout>
    );
}
