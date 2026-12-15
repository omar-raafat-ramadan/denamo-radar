export type RegisterRequest = {
    name: string;
    email: string;
    departmentId: string;
};

export type LoginRequest = {
    email: string;
    password: string;
};

export type VerifyEmailRequest = {
    token: string;
};

export type CreatePasswordRequest = {
    token: string;
    password: string;
    confirmPassword: string;
};

export type ForgotPasswordRequest = {
    email: string;
};

export type ResetPasswordRequest = {
    token: string;
    password: string;
    confirmPassword: string;
};
