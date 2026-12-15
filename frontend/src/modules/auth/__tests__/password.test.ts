import { describe, expect, test } from 'bun:test';

import {
    getPasswordRequirementState,
    isPasswordPolicySatisfied,
    passwordsMatch,
} from '../utils/password';

describe('password utilities', () => {
    test('evaluates password requirement state', () => {
        const state = getPasswordRequirementState('Test@1234');
        expect(state).toEqual({
            minLength: true,
            hasUppercase: true,
            hasLowercase: true,
            hasNumber: true,
            hasSpecial: true,
        });
    });

    test('validates password policy', () => {
        expect(isPasswordPolicySatisfied('Test@1234')).toBe(true);
        expect(isPasswordPolicySatisfied('short1!')).toBe(false);
    });

    test('compares password confirmation', () => {
        expect(passwordsMatch('a', 'a')).toBe(true);
        expect(passwordsMatch('a', 'b')).toBe(false);
    });
});
