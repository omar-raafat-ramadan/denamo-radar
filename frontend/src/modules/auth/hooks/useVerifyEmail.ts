'use client';

import { useEffect, useRef, useState } from 'react';

import { toast } from 'sonner';

import useNavigation from '@/core/navigation/hooks/useNavigation';

import { AuthErrorCode } from '../enums/AuthErrorCode';
import { AUTH_ROUTES } from '../routes/authRoutes';
import { getAuthService } from '../services/authService';
import type { VerificationStatus } from '../types/auth';
import { isAuthApiError } from '../utils/errors';
import useAuthLocale from './useAuthLocale';

export default function useVerifyEmail() {
    const { t } = useAuthLocale();
    const { searchParams, replace } = useNavigation();
    const token = searchParams.get('token');
    const [status, setStatus] = useState<VerificationStatus>('idle');
    const startedRef = useRef(false);

    useEffect(() => {
        if (startedRef.current) return;
        startedRef.current = true;

        async function verify(): Promise<void> {
            if (!token) {
                setStatus('invalid');
                toast.error(t.verifyEmail.missingToken);
                return;
            }

            setStatus('verifying');

            try {
                const response = await getAuthService().verifyEmail({ token });
                setStatus('success');
                toast.success(t.verifyEmail.success);
                replace(AUTH_ROUTES.createPassword, { query: { token: response.passwordSetupToken } });
            } catch (error) {
                if (isAuthApiError(error)) {
                    if (error.code === AuthErrorCode.EXPIRED_TOKEN) {
                        setStatus('expired');
                    } else if (error.code === AuthErrorCode.TOKEN_ALREADY_USED) {
                        setStatus('already_used');
                    } else if (error.code === AuthErrorCode.INVALID_TOKEN) {
                        setStatus('invalid');
                    } else {
                        setStatus('error');
                    }
                    toast.error(error.message);
                    return;
                }

                setStatus('error');
                toast.error(t.errors.unexpected);
            }
        }

        void verify();
    }, [replace, t.errors.unexpected, t.verifyEmail.missingToken, t.verifyEmail.success, token]);

    const message = (() => {
        switch (status) {
            case 'verifying':
                return t.verifyEmail.verifying;
            case 'success':
                return t.verifyEmail.success;
            case 'invalid':
                return t.verifyEmail.invalid;
            case 'expired':
                return t.verifyEmail.expired;
            case 'already_used':
                return t.verifyEmail.alreadyUsed;
            case 'error':
                return t.verifyEmail.error;
            default:
                return t.verifyEmail.verifying;
        }
    })();

    return {
        status,
        message,
        token,
        t,
    };
}
