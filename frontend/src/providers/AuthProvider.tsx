'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type JSX,
    type ReactNode,
} from 'react';

import { AUTH_STORAGE_KEYS } from '@/modules/auth/constants/storageKeys';
import { getAuthService } from '@/modules/auth/services/authService';
import type { AuthState } from '@/modules/auth/types/auth';
import type { AuthSession } from '@/modules/auth/types/session';
import type { User } from '@/modules/auth/types/user';
import { isSessionExpired } from '@/modules/auth/utils/token';

type AuthContextValue = AuthState & {
    setSession: (session: AuthSession | null) => void;
    setUser: (user: User | null) => void;
    resetAuth: () => void;
    refreshUser: () => Promise<User | null>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const INITIAL_STATE: AuthState = {
    user: null,
    session: null,
    isAuthenticated: false,
    isLoading: true,
    isInitialized: false,
};

function readSessionSafe(): AuthSession | null {
    if (typeof window === 'undefined') return null;
    try {
        const raw = window.localStorage.getItem(AUTH_STORAGE_KEYS.session);
        if (!raw) return null;
        return JSON.parse(raw) as AuthSession;
    } catch {
        return null;
    }
}

function persistSession(session: AuthSession | null): void {
    if (typeof window === 'undefined') return;
    try {
        if (!session) {
            window.localStorage.removeItem(AUTH_STORAGE_KEYS.session);
            return;
        }
        window.localStorage.setItem(AUTH_STORAGE_KEYS.session, JSON.stringify(session));
    } catch {
        // ignore
    }
}

type AuthProviderProps = {
    children: ReactNode;
};

export default function AuthProvider({ children }: AuthProviderProps): JSX.Element {
    const [state, setState] = useState<AuthState>(INITIAL_STATE);

    const setSession = useCallback((session: AuthSession | null) => {
        persistSession(session);
        setState((prev) => ({
            ...prev,
            session,
            user: session?.user ?? null,
            isAuthenticated: Boolean(session),
            isLoading: false,
            isInitialized: true,
        }));
    }, []);

    const setUser = useCallback((user: User | null) => {
        setState((prev) => {
            if (!prev.session || !user) {
                return {
                    ...prev,
                    user,
                    isAuthenticated: Boolean(prev.session && user),
                };
            }
            const nextSession: AuthSession = { ...prev.session, user };
            persistSession(nextSession);
            return {
                ...prev,
                user,
                session: nextSession,
                isAuthenticated: true,
            };
        });
    }, []);

    const resetAuth = useCallback(() => {
        persistSession(null);
        if (typeof window !== 'undefined') {
            try {
                window.sessionStorage.removeItem(AUTH_STORAGE_KEYS.registrationContext);
            } catch {
                // ignore
            }
        }
        setState({
            user: null,
            session: null,
            isAuthenticated: false,
            isLoading: false,
            isInitialized: true,
        });
    }, []);

    const refreshUser = useCallback(async (): Promise<User | null> => {
        try {
            const user = await getAuthService().getCurrentUser();
            setUser(user);
            return user;
        } catch {
            resetAuth();
            return null;
        }
    }, [resetAuth, setUser]);

    useEffect(() => {
        let cancelled = false;

        async function initialize(): Promise<void> {
            const stored = readSessionSafe();
            if (!stored || isSessionExpired(stored.expiresAt)) {
                persistSession(null);
                if (!cancelled) {
                    setState({
                        user: null,
                        session: null,
                        isAuthenticated: false,
                        isLoading: false,
                        isInitialized: true,
                    });
                }
                return;
            }

            if (!cancelled) {
                setState({
                    user: stored.user,
                    session: stored,
                    isAuthenticated: true,
                    isLoading: true,
                    isInitialized: false,
                });
            }

            try {
                const user = await getAuthService().getCurrentUser();
                if (cancelled) return;
                const nextSession: AuthSession = { ...stored, user };
                persistSession(nextSession);
                setState({
                    user,
                    session: nextSession,
                    isAuthenticated: true,
                    isLoading: false,
                    isInitialized: true,
                });
            } catch {
                if (cancelled) return;
                persistSession(null);
                setState({
                    user: null,
                    session: null,
                    isAuthenticated: false,
                    isLoading: false,
                    isInitialized: true,
                });
            }
        }

        void initialize();
        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        function handleStorage(event: StorageEvent): void {
            if (event.key !== AUTH_STORAGE_KEYS.session) return;
            if (!event.newValue) {
                resetAuth();
                return;
            }
            const stored = readSessionSafe();
            if (!stored || isSessionExpired(stored.expiresAt)) {
                resetAuth();
                return;
            }
            setState({
                user: stored.user,
                session: stored,
                isAuthenticated: true,
                isLoading: false,
                isInitialized: true,
            });
        }

        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, [resetAuth]);

    const value = useMemo<AuthContextValue>(
        () => ({
            ...state,
            setSession,
            setUser,
            resetAuth,
            refreshUser,
        }),
        [state, setSession, setUser, resetAuth, refreshUser]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthContextValue {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuthContext must be used within AuthProvider');
    }
    return context;
}
