'use client';

import useSessionStorage from '@/core/hooks/useSessionStorage';

import { AUTH_STORAGE_KEYS } from '../constants/storageKeys';
import type { RegistrationContext } from '../types/auth';

/**
 * Manages the temporary registration context stored in sessionStorage
 * between registration and the check-email confirmation screen.
 */
export default function useRegistrationContext() {
    const [context, setContext, clearContext] = useSessionStorage<RegistrationContext | null>(
        AUTH_STORAGE_KEYS.registrationContext,
        null
    );

    return {
        context,
        saveContext: setContext,
        clearContext,
    };
}
