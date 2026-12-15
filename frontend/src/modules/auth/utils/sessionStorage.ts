import { AUTH_STORAGE_KEYS } from '../constants/storageKeys';
import type { AuthSession } from '../types/session';

export function readStoredSession(): AuthSession | null {
    if (typeof window === 'undefined') return null;
    try {
        const raw = window.localStorage.getItem(AUTH_STORAGE_KEYS.session);
        if (!raw) return null;
        return JSON.parse(raw) as AuthSession;
    } catch {
        return null;
    }
}

export function readAccessToken(): string | null {
    return readStoredSession()?.accessToken ?? null;
}

export function persistStoredSession(session: AuthSession | null): void {
    if (typeof window === 'undefined') return;
    try {
        if (!session) {
            window.localStorage.removeItem(AUTH_STORAGE_KEYS.session);
            return;
        }
        window.localStorage.setItem(AUTH_STORAGE_KEYS.session, JSON.stringify(session));
    } catch {
        // Ignore storage quota or privacy-mode errors.
    }
}

export function clearRegistrationContextStorage(): void {
    if (typeof window === 'undefined') return;
    try {
        window.sessionStorage.removeItem(AUTH_STORAGE_KEYS.registrationContext);
    } catch {
        // Ignore storage access errors.
    }
}
