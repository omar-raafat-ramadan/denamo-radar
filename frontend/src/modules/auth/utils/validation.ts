import { z } from 'zod';

import { ALLOWED_EMAIL_DOMAIN, PASSWORD_POLICY_REGEX } from '../constants/passwordPolicy';
import { normalizeEmail } from './email';

export const companyEmailSchema = z
    .string()
    .trim()
    .min(1, 'Company email is required')
    .email('Enter a valid email address')
    .transform(normalizeEmail)
    .refine((email) => email.endsWith(ALLOWED_EMAIL_DOMAIN), {
        message: `Only ${ALLOWED_EMAIL_DOMAIN} email addresses are allowed`,
    });

export const registerSchema = z.object({
    name: z.string().trim().min(1, 'Full name is required'),
    email: companyEmailSchema,
    departmentId: z.string().min(1, 'Department is required'),
});

export const loginSchema = z.object({
    email: companyEmailSchema,
    password: z.string().min(1, 'Password is required'),
});

export const createPasswordSchema = z
    .object({
        password: z
            .string()
            .min(1, 'Password is required')
            .regex(
                PASSWORD_POLICY_REGEX,
                'Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character'
            ),
        confirmPassword: z.string().min(1, 'Confirm password is required'),
    })
    .refine((values) => values.password === values.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });

export const forgotPasswordSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, 'Email is required')
        .email('Enter a valid email address')
        .transform(normalizeEmail),
});

export const resetPasswordSchema = createPasswordSchema;

export type RegisterSchema = z.infer<typeof registerSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
export type CreatePasswordSchema = z.infer<typeof createPasswordSchema>;
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
