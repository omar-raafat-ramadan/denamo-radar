import type { Department } from '../types/department';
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
import type { User } from '../types/user';

export type AuthService = {
    getDepartments(): Promise<Department[]>;
    register(payload: RegisterRequest): Promise<RegisterResponse>;
    verifyEmail(payload: VerifyEmailRequest): Promise<VerifyEmailResponse>;
    createPassword(payload: CreatePasswordRequest): Promise<CreatePasswordResponse>;
    forgotPassword(payload: ForgotPasswordRequest): Promise<ForgotPasswordResponse>;
    resetPassword(payload: ResetPasswordRequest): Promise<ResetPasswordResponse>;
    login(payload: LoginRequest): Promise<LoginResponse>;
    logout(): Promise<void>;
    getCurrentUser(): Promise<User>;
};
