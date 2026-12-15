import type { AuthSession } from './session';
import type { User } from './user';

export type AuthState = {
    user: User | null;
    session: AuthSession | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isInitialized: boolean;
};

export type RegisterFormValues = {
    name: string;
    email: string;
    departmentId: string;
};

export type LoginFormValues = {
    email: string;
    password: string;
};

export type CreatePasswordFormValues = {
    password: string;
    confirmPassword: string;
};

export type ForgotPasswordFormValues = {
    email: string;
};

export type ResetPasswordFormValues = {
    password: string;
    confirmPassword: string;
};

export type PasswordRequirementState = {
    minLength: boolean;
    hasUppercase: boolean;
    hasLowercase: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
};

export type RegistrationContext = {
    email: string;
};

export type VerificationStatus =
    | 'idle'
    | 'verifying'
    | 'success'
    | 'invalid'
    | 'expired'
    | 'already_used'
    | 'error';
