import { PASSWORD_POLICY, PASSWORD_POLICY_REGEX } from '../constants/passwordPolicy';
import type { PasswordRequirementState } from '../types/auth';

export function getPasswordRequirementState(password: string): PasswordRequirementState {
    return {
        minLength: password.length >= PASSWORD_POLICY.minLength,
        hasUppercase: /[A-Z]/.test(password),
        hasLowercase: /[a-z]/.test(password),
        hasNumber: /\d/.test(password),
        hasSpecial: /[^A-Za-z0-9]/.test(password),
    };
}

export function isPasswordPolicySatisfied(password: string): boolean {
    return PASSWORD_POLICY_REGEX.test(password);
}

export function passwordsMatch(password: string, confirmPassword: string): boolean {
    return password === confirmPassword;
}
