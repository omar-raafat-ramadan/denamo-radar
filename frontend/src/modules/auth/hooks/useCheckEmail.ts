'use client';

import { useEffect } from 'react';

import useNavigation from '@/core/navigation/hooks/useNavigation';

import { AUTH_ROUTES } from '../routes/authRoutes';
import useAuthLocale from './useAuthLocale';
import useRegistrationContext from './useRegistrationContext';

export default function useCheckEmail() {
    const { t, interpolate } = useAuthLocale();
    const { push, replace } = useNavigation();
    const { context } = useRegistrationContext();

    useEffect(() => {
        if (!context?.email) {
            replace(AUTH_ROUTES.register);
        }
    }, [context?.email, replace]);

    function goToLogin(): void {
        push(AUTH_ROUTES.login);
    }

    return {
        email: context?.email ?? '',
        description: context?.email
            ? interpolate(t.checkEmail.description, { email: context.email })
            : t.checkEmail.missingContext,
        isReady: true,
        goToLogin,
        t,
    };
}
