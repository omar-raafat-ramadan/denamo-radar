'use client';

import { type Control, type FieldValues, type Path, useWatch } from 'react-hook-form';

import type { PasswordRequirementState } from '../types/auth';
import { getPasswordRequirementState } from '../utils/password';

/**
 * Watches a react-hook-form password field and returns live password policy requirement states.
 */
export default function usePasswordRequirements<T extends FieldValues>(
    control: Control<T>,
    name: Path<T>
): PasswordRequirementState {
    const watchedValue = useWatch({ control, name });
    const password = typeof watchedValue === 'string' ? watchedValue : '';
    return getPasswordRequirementState(password);
}
