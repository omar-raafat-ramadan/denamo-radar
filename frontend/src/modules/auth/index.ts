export { default as AuthLayout } from './components/AuthLayout';
export { default as LoginPage } from './pages/LoginPage';
export { default as RegisterPage } from './pages/RegisterPage';
export { default as ForgotPasswordPage } from './pages/ForgotPasswordPage';
export { default as ResetPasswordPage } from './pages/ResetPasswordPage';
export { default as CheckEmailPage } from './pages/CheckEmailPage';
export { default as VerifyEmailPage } from './pages/VerifyEmailPage';
export { default as CreatePasswordPage } from './pages/CreatePasswordPage';

export { default as AuthGuard } from './routes/AuthGuard';
export { default as GuestGuard } from './routes/GuestGuard';
export { default as PermissionGuard } from './routes/PermissionGuard';
export { AUTH_ROUTES } from './routes/authRoutes';

export { default as useAuth } from './hooks/useAuth';
export { default as useLogin } from './hooks/useLogin';
export { default as useRegister } from './hooks/useRegister';
export { default as useForgotPassword } from './hooks/useForgotPassword';
export { default as useResetPassword } from './hooks/useResetPassword';
export { default as useLogout } from './hooks/useLogout';
export { default as usePasswordRequirements } from './hooks/usePasswordRequirements';
export { default as useRegistrationContext } from './hooks/useRegistrationContext';
export { default as usePermission } from './hooks/usePermission';
export { default as useAuthGuard, useGuestGuard } from './hooks/useAuthGuard';

export { loginMetadata } from './meta/login';
export { registerMetadata } from './meta/register';
export { forgotPasswordMetadata } from './meta/forgotPassword';
export { resetPasswordMetadata } from './meta/resetPassword';
export { checkEmailMetadata } from './meta/checkEmail';
export { verifyEmailMetadata } from './meta/verifyEmail';
export { createPasswordMetadata } from './meta/createPassword';

export { getAuthService } from './services/authService';

export { UserRole } from './enums/UserRole';
export { Permission } from './enums/Permission';
export { TokenType } from './enums/TokenType';
export { AuthErrorCode } from './enums/AuthErrorCode';
