'use client';

import type { JSX } from 'react';

import Spinner from '@/components/ui/Spinner';

import CheckEmail from '../components/CheckEmail';
import useCheckEmail from '../hooks/useCheckEmail';

export default function CheckEmailContainer(): JSX.Element {
    const { email, description, isReady, goToLogin, t } = useCheckEmail();

    if (!isReady) {
        return <Spinner />;
    }

    return (
        <CheckEmail
            email={email}
            description={description}
            instructions={t.checkEmail.instructions}
            backToLoginLabel={t.common.backToLogin}
            onBackToLogin={goToLogin}
        />
    );
}
