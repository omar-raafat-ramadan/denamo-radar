import axios, { type AxiosError, type AxiosInstance } from 'axios';

import { env } from '@/core/env';

import { AUTH_ENDPOINTS, SESSION_TTL_MS } from '../constants/defaultValues';
import { AUTH_STORAGE_KEYS } from '../constants/storageKeys';
import { AuthErrorCode } from '../enums/AuthErrorCode';
import type { Permission } from '../enums/Permission';
import type { UserRole } from '../enums/UserRole';
import type { Department, DepartmentHod } from '../types/department';
import type {
    CreatePasswordRequest,
    ForgotPasswordRequest,
    LoginRequest,
    RegisterRequest,
    ResetPasswordRequest,
    VerifyEmailRequest,
} from '../types/requests';
import type {
    CreatePasswordResponse,
    ForgotPasswordResponse,
    LoginResponse,
    RegisterResponse,
    ResetPasswordResponse,
    VerifyEmailResponse,
} from '../types/responses';
import type { AuthSession } from '../types/session';
import type { User } from '../types/user';
import { createAuthError, mapAuthErrorCodeToMessage } from '../utils/errors';
import { createExpiresAt } from '../utils/token';
import type { AuthService } from './authService.types';

type NestErrorBody = {
    statusCode?: number;
    message?: string | string[];
    error?: string;
    code?: AuthErrorCode;
    field?: string;
};

type BackendDepartment = {
    id: string;
    name: string;
    hod: DepartmentHod | null;
};

type BackendUser = {
    id: string;
    name: string | null;
    email: string;
    role: UserRole;
    permissions: Permission[];
    isVerified: boolean;
    isActive: boolean;
    department: {
        id: string;
        name: string;
    };
    approvingHod: DepartmentHod | null;
};

type BackendRegisterResponse = {
    message: string;
    user: {
        id: string;
        email: string;
        role: UserRole;
        isVerified: boolean;
        departmentId: string;
        createdAt: string;
    };
    department: {
        id: string;
        name: string;
    };
    approvingHod: DepartmentHod | null;
};

type BackendVerifyEmailResponse = {
    verified: boolean;
    message: string;
    token: string;
    redirectUrl: string;
};

type BackendCreatePasswordResponse = {
    message: string;
    redirectUrl: string;
};

type BackendLoginResponse =
{
    accessToken: string;
    user: BackendUser;
};

function readStoredSession(): AuthSession | null {
    if (typeof window === 'undefined') return null;
    try {
        const raw = window.localStorage.getItem(AUTH_STORAGE_KEYS.session);
        if (!raw) return null;
        return JSON.parse(raw) as AuthSession;
    } catch {
        return null;
    }
}

function normalizeUser(raw: BackendUser): User {
    return {
        id: raw.id,
        name: raw.name ?? null,
        email: raw.email,
        role: raw.role,
        permissions: Array.isArray(raw.permissions) ? raw.permissions : [],
        isVerified: raw.isVerified,
        isActive: raw.isActive,
        department: raw.department,
        approvingHod: raw.approvingHod ?? null,
        departmentId: raw.department?.id ?? '',
        approvingHodId: raw.approvingHod?.id ?? null,
        isEmailVerified: raw.isVerified,
        isPasswordCreated: true,
    };
}

function normalizeDepartment(raw: BackendDepartment): Department {
    return {
        id: raw.id,
        name: raw.name,
        hod: raw.hod ?? null,
        hodId: raw.hod?.id ?? null,
        isActive: true,
    };
}

function decodeJwtExpiresAt(accessToken: string): string {
    try {
        const parts = accessToken.split('.');
        if (parts.length !== 3 || !parts[1]) {
            return createExpiresAt(SESSION_TTL_MS);
        }
        const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
        const json =
            typeof window !== 'undefined'
                ? window.atob(base64)
                : Buffer.from(base64, 'base64').toString('utf8');
        const payload = JSON.parse(json) as { exp?: number };
        if (typeof payload.exp === 'number' && Number.isFinite(payload.exp)) {
            return new Date(payload.exp * 1000).toISOString();
        }
    } catch {
        // Fallback to default session TTL if JWT payload cannot be decoded.
    }
    return createExpiresAt(SESSION_TTL_MS);
}

function createClient(): AxiosInstance {
    if (!env.apiBaseUrl) {
        throw createAuthError(
            AuthErrorCode.UNEXPECTED_ERROR,
            'API base URL is not configured.',
            500
        );
    }

    const client = axios.create({
        baseURL: env.apiBaseUrl,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
    });

    client.interceptors.request.use((config) => {
        const session = readStoredSession();
        if (session?.accessToken) {
            config.headers.Authorization = `Bearer ${session.accessToken}`;
        }
        return config;
    });

    return client;
}

function extractMessage(body?: NestErrorBody): string | undefined {
    if (!body?.message) return undefined;
    if (Array.isArray(body.message)) {
        return body.message.filter(Boolean).join('. ');
    }
    return body.message;
}

function inferErrorCode(status: number, message?: string): AuthErrorCode {
    const msg = (message ?? '').toLowerCase();

    if (
        msg === 'errors.invalidorusedtoken' ||
        msg === 'errors.usedresettoken' ||
        msg.includes('already used') ||
        msg.includes('or used')
    ) {
        return AuthErrorCode.TOKEN_ALREADY_USED;
    }
    if (
        msg === 'errors.expiredverificationlink' ||
        msg === 'errors.expiredverificationtoken' ||
        msg === 'errors.expiredresettoken' ||
        msg.includes('expired')
    ) {
        return status === 401 ? AuthErrorCode.SESSION_EXPIRED : AuthErrorCode.EXPIRED_TOKEN;
    }
    if (
        msg === 'errors.verificationtokenrequired' ||
        msg === 'errors.invalidverificationlink' ||
        msg === 'errors.invalidresettoken' ||
        msg.includes('verification link') ||
        msg.includes('verification token') ||
        msg.includes('reset link') ||
        msg.includes('reset token')
    ) {
        return AuthErrorCode.INVALID_TOKEN;
    }
    if (msg === 'errors.invalidemaildomain' || msg.includes('@yourparts.com') || msg.includes('email domain')) {
        return AuthErrorCode.INVALID_EMAIL_DOMAIN;
    }
    if (status === 409 || msg === 'errors.emailalreadyexists' || msg.includes('already exists')) {
        return AuthErrorCode.EMAIL_ALREADY_EXISTS;
    }
    if (msg === 'errors.departmentnotfound' || msg.includes('department')) {
        return AuthErrorCode.DEPARTMENT_NOT_FOUND;
    }
    if (msg === 'errors.accountdeactivated' || msg.includes('deactivated')) {
        return AuthErrorCode.ACCOUNT_INACTIVE;
    }
    if (
        msg === 'errors.emailnotverified' ||
        msg === 'errors.emailnotverifiedforportal' ||
        msg.includes('verify your email')
    ) {
        return AuthErrorCode.EMAIL_NOT_VERIFIED;
    }
    if (msg === 'errors.passwordnotcreated' || msg.includes('create your password')) {
        return AuthErrorCode.PASSWORD_NOT_CREATED;
    }
    if (status === 400 && (msg === 'errors.passwordsdonotmatch' || msg.includes('password'))) {
        return AuthErrorCode.INVALID_PASSWORD;
    }
    if (status === 401) {
        if (
            msg === 'errors.sessionexpiredorrevoked' ||
            msg === 'errors.tokenrequired' ||
            msg === 'errors.invalidorexpiredtoken' ||
            msg === 'errors.invalidtokenpayload' ||
            msg.includes('session') ||
            msg.includes('token') ||
            msg.includes('terminated')
        ) {
            return AuthErrorCode.SESSION_EXPIRED;
        }
        return AuthErrorCode.INVALID_CREDENTIALS;
    }

    return AuthErrorCode.UNEXPECTED_ERROR;
}

function inferErrorField(code: AuthErrorCode, message?: string): string | undefined {
    const msg = (message ?? '').toLowerCase();
    if (code === AuthErrorCode.INVALID_EMAIL_DOMAIN || code === AuthErrorCode.EMAIL_ALREADY_EXISTS) {
        return 'email';
    }
    if (code === AuthErrorCode.DEPARTMENT_NOT_FOUND) {
        return 'departmentId';
    }
    if (code === AuthErrorCode.INVALID_PASSWORD) {
        return msg === 'errors.passwordsdonotmatch' || msg.includes('confirm') || msg.includes('do not match')
            ? 'confirmPassword'
            : 'password';
    }
    return undefined;
}

function mapAxiosError(error: unknown): never {
    if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<NestErrorBody>;
        const status = axiosError.response?.status ?? 500;
        const body = axiosError.response?.data;
        const rawMessage = extractMessage(body);
        const code = body?.code ?? inferErrorCode(status, rawMessage);
        const field = body?.field ?? inferErrorField(code, rawMessage);
        const isRawI18nKey = Boolean(rawMessage && /^errors\.[a-zA-Z0-9_.]+$/.test(rawMessage));
        const message = !rawMessage || isRawI18nKey ? mapAuthErrorCodeToMessage(code) : rawMessage;
        throw createAuthError(code, message, status, field);
    }

    throw createAuthError(
        AuthErrorCode.UNEXPECTED_ERROR,
        mapAuthErrorCodeToMessage(AuthErrorCode.UNEXPECTED_ERROR),
        500
    );
}

export const authApiService: AuthService = {
    async getDepartments() {
        try {
            const { data } = await createClient().get<BackendDepartment[]>(AUTH_ENDPOINTS.departments);
            return data.map(normalizeDepartment);
        } catch (error) {
            return mapAxiosError(error);
        }
    },

    async register(payload: RegisterRequest): Promise<RegisterResponse> {
        try {
            const { data } = await createClient().post<BackendRegisterResponse>(
                AUTH_ENDPOINTS.register,
                payload
            );
            return {
                email: data.user.email,
                message: data.message,
            };
        } catch (error) {
            return mapAxiosError(error);
        }
    },

    async verifyEmail(payload: VerifyEmailRequest): Promise<VerifyEmailResponse> {
        try {
            const { data } = await createClient().get<BackendVerifyEmailResponse>(
                AUTH_ENDPOINTS.verifyEmail,
                { params: { token: payload.token } }
            );
            return {
                passwordSetupToken: data.token,
                message: data.message,
                redirectUrl: data.redirectUrl,
            };
        } catch (error) {
            return mapAxiosError(error);
        }
    },

    async createPassword(payload: CreatePasswordRequest): Promise<CreatePasswordResponse> {
        try {
            const { data } = await createClient().post<BackendCreatePasswordResponse>(
                AUTH_ENDPOINTS.createPassword,
                {
                    token: payload.token,
                    password: payload.password,
                    confirmPassword: payload.confirmPassword,
                }
            );
            return {
                message: data.message,
                redirectUrl: data.redirectUrl,
            };
        } catch (error) {
            return mapAxiosError(error);
        }
    },

    async forgotPassword(payload: ForgotPasswordRequest): Promise<ForgotPasswordResponse> {
        try {
            const { data } = await createClient().post<{ message: string }>(
                AUTH_ENDPOINTS.forgotPassword,
                { email: payload.email }
            );
            return {
                message: data.message,
            };
        } catch (error) {
            return mapAxiosError(error);
        }
    },

    async resetPassword(payload: ResetPasswordRequest): Promise<ResetPasswordResponse> {
        try {
            const { data } = await createClient().post<BackendCreatePasswordResponse>(
                AUTH_ENDPOINTS.resetPassword,
                {
                    token: payload.token,
                    password: payload.password,
                    confirmPassword: payload.confirmPassword,
                }
            );
            return {
                message: data.message,
                redirectUrl: data.redirectUrl,
            };
        } catch (error) {
            return mapAxiosError(error);
        }
    },

    async login(payload: LoginRequest): Promise<LoginResponse> {
        try {
            const client = createClient();
            const { data } = await client.post<BackendLoginResponse | (BackendUser & { accessToken: string })>(
                AUTH_ENDPOINTS.login,
                payload
            );
            const accessToken = data.accessToken;
            let rawUser: BackendUser;
            try {
                const meResponse = await client.get<BackendUser>(AUTH_ENDPOINTS.me, {
                    headers: { Authorization: `Bearer ${accessToken}` },
                });
                rawUser = meResponse.data;
            } catch {
                rawUser = 'user' in data && data.user ? data.user : (data as BackendUser);
            }
            const user = normalizeUser(rawUser);
            const session: AuthSession = {
                accessToken,
                user,
                expiresAt: decodeJwtExpiresAt(accessToken),
            };
            return { session };
        } catch (error) {
            return mapAxiosError(error);
        }
    },

    async logout() {
        try {
            await createClient().post(AUTH_ENDPOINTS.logout);
        } catch (error) {
            return mapAxiosError(error);
        }
    },

    async getCurrentUser() {
        try {
            const { data } = await createClient().get<BackendUser>(AUTH_ENDPOINTS.me);
            return normalizeUser(data);
        } catch (error) {
            return mapAxiosError(error);
        }
    },
};
