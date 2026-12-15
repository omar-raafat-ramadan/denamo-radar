import { ALLOWED_EMAIL_DOMAIN } from '../constants/passwordPolicy';

export function normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
}

export function isValidEmailFormat(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function hasAllowedEmailDomain(email: string): boolean {
    return normalizeEmail(email).endsWith(ALLOWED_EMAIL_DOMAIN);
}

export function isCompanyEmail(email: string): boolean {
    return isValidEmailFormat(email) && hasAllowedEmailDomain(email);
}
