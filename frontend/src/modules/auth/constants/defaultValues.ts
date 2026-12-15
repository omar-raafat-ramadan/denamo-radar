import type {
    CreatePasswordFormValues,
    ForgotPasswordFormValues,
    LoginFormValues,
    RegisterFormValues,
    ResetPasswordFormValues,
} from '../types/auth';

export const REGISTER_DEFAULT_VALUES: RegisterFormValues = {
    name: '',
    email: '',
    departmentId: '',
};

export const LOGIN_DEFAULT_VALUES: LoginFormValues = {
    email: '',
    password: '',
};

export const CREATE_PASSWORD_DEFAULT_VALUES: CreatePasswordFormValues = {
    password: '',
    confirmPassword: '',
};

export const FORGOT_PASSWORD_DEFAULT_VALUES: ForgotPasswordFormValues = {
    email: '',
};

export const RESET_PASSWORD_DEFAULT_VALUES: ResetPasswordFormValues = {
    password: '',
    confirmPassword: '',
};

export const AUTH_ENDPOINTS = {
    departments: '/departments',
    register: '/auth/register',
    verifyEmail: '/auth/verify-email',
    createPassword: '/auth/create-password',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    login: '/auth/login',
    logout: '/auth/logout',
    me: '/auth/me',
} as const;

export const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;
export const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
