import { describe, expect, test } from 'bun:test';

import { createPasswordSchema, loginSchema, registerSchema } from '../utils/validation';

describe('auth validation schemas', () => {
    test('accepts valid registration payload', () => {
        const result = registerSchema.safeParse({
            name: 'New User',
            email: '  New.User@YourParts.com ',
            departmentId: 'dept-it',
        });
        expect(result.success).toBe(true);
        if (result.success) {
            expect(result.data.name).toBe('New User');
            expect(result.data.email).toBe('new.user@yourparts.com');
        }
    });

    test('rejects missing name', () => {
        const result = registerSchema.safeParse({
            name: '   ',
            email: 'user@yourparts.com',
            departmentId: 'dept-it',
        });
        expect(result.success).toBe(false);
    });

    test('rejects invalid email format', () => {
        const result = registerSchema.safeParse({
            email: 'not-an-email',
            departmentId: 'dept-it',
        });
        expect(result.success).toBe(false);
    });

    test('rejects non-company email domain', () => {
        const result = registerSchema.safeParse({
            email: 'user@gmail.com',
            departmentId: 'dept-it',
        });
        expect(result.success).toBe(false);
    });

    test('rejects missing department', () => {
        const result = registerSchema.safeParse({
            email: 'user@yourparts.com',
            departmentId: '',
        });
        expect(result.success).toBe(false);
    });

    test('rejects password confirmation mismatch', () => {
        const result = createPasswordSchema.safeParse({
            password: 'Test@1234',
            confirmPassword: 'Test@9999',
        });
        expect(result.success).toBe(false);
    });

    test('rejects weak passwords', () => {
        const result = createPasswordSchema.safeParse({
            password: 'weak',
            confirmPassword: 'weak',
        });
        expect(result.success).toBe(false);
    });

    test('accepts valid login payload', () => {
        const result = loginSchema.safeParse({
            email: 'employee@yourparts.com',
            password: 'Test@1234',
        });
        expect(result.success).toBe(true);
    });
});
