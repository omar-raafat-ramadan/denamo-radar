'use client';

import { useAuthContext } from '@/providers/AuthProvider';

/**
 * Main authentication hook — exposes centralized auth state and session actions.
 */
export default function useAuth() {
    return useAuthContext();
}
