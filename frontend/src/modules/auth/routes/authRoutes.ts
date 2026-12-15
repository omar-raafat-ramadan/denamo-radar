export const AUTH_ROUTES = {
    login: '/login',
    register: '/register',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
    checkEmail: '/check-email',
    verifyEmail: '/verify-email',
    createPassword: '/create-password',
    home: '/',
} as const;

export type AuthRoute = (typeof AUTH_ROUTES)[keyof typeof AUTH_ROUTES];
