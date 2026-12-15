import type { AuthErrorCode } from '../enums/AuthErrorCode';
import type { AuthSession } from './session';
import type { User } from './user';

export type RegisterResponse = {
    email: string;
    message: string;
};

export type LoginResponse = {
    session: AuthSession;
};

export type VerifyEmailResponse = {
    passwordSetupToken: string;
    email?: string;
    message?: string;
    redirectUrl?: string;
};

export type CreatePasswordResponse = {
    message: string;
    redirectUrl?: string;
};

export type ForgotPasswordResponse = {
    message: string;
};

export type ResetPasswordResponse = {
    message: string;
    redirectUrl?: string;
};

export type GetCurrentUserResponse = {
    user: User;
};

export type ApiError = {
    status: number;
    code: AuthErrorCode;
    message: string;
    field?: string;
};
