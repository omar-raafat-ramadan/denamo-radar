import { env } from '@/core/env';

import { AuthErrorCode } from '../enums/AuthErrorCode';
import { createAuthError } from '../utils/errors';
import { authApiService } from './authApiService';
import type { AuthService } from './authService.types';

/**
 * Returns the real backend authentication service.
 */
export function getAuthService(): AuthService {
    if (!env.apiBaseUrl) {
        throw createAuthError(
            AuthErrorCode.UNEXPECTED_ERROR,
            'NEXT_PUBLIC_API_BASE_URL is required to connect to the backend API.',
            500
        );
    }

    return authApiService;
}

export type { AuthService } from './authService.types';
