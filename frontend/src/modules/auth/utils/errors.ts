import { AuthErrorCode } from '../enums/AuthErrorCode';
import type { ApiError } from '../types/responses';

export class AuthApiError extends Error {
    readonly status: number;
    readonly code: AuthErrorCode;
    readonly field?: string;

    constructor({ status, code, message, field }: ApiError) {
        super(message);
        this.name = 'AuthApiError';
        this.status = status;
        this.code = code;
        this.field = field;
    }
}

export function isAuthApiError(error: unknown): error is AuthApiError {
    return error instanceof AuthApiError;
}

export function createAuthError(
    code: AuthErrorCode,
    message: string,
    status: number,
    field?: string
): AuthApiError {
    return new AuthApiError({ status, code, message, field });
}

export function getAuthErrorMessage(error: unknown, fallback = 'Something went wrong'): string {
    if (isAuthApiError(error)) return error.message;
    if (error instanceof Error && error.message) return error.message;
    return fallback;
}

export function mapAuthErrorCodeToMessage(code: AuthErrorCode): string {
    switch (code) {
        case AuthErrorCode.INVALID_CREDENTIALS:
            return 'Invalid email or password.';
        case AuthErrorCode.INVALID_EMAIL_DOMAIN:
            return 'Only @yourparts.com email addresses are allowed.';
        case AuthErrorCode.EMAIL_ALREADY_EXISTS:
            return 'An account with this email already exists.';
        case AuthErrorCode.EMAIL_NOT_VERIFIED:
            return 'Please verify your email before logging in.';
        case AuthErrorCode.PASSWORD_NOT_CREATED:
            return 'Please create your password before logging in.';
        case AuthErrorCode.ACCOUNT_INACTIVE:
            return 'This account is inactive. Contact your administrator.';
        case AuthErrorCode.DEPARTMENT_NOT_FOUND:
            return 'Selected department is invalid or inactive.';
        case AuthErrorCode.INVALID_TOKEN:
            return 'This link is invalid.';
        case AuthErrorCode.EXPIRED_TOKEN:
            return 'This link has expired.';
        case AuthErrorCode.TOKEN_ALREADY_USED:
            return 'This link has already been used.';
        case AuthErrorCode.INVALID_PASSWORD:
            return 'Password does not meet the required policy.';
        case AuthErrorCode.SESSION_EXPIRED:
            return 'Your session has expired. Please log in again.';
        case AuthErrorCode.UNEXPECTED_ERROR:
        default:
            return 'Something went wrong. Please try again.';
    }
}
