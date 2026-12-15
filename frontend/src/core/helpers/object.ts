import { snakeCase } from 'change-case';
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';

import type { ValidationError } from '@/core/http/types/ValidationError';

export type AnyObject = Record<string, unknown>;

export function toQueryString(params: Record<string, unknown>): string {
    const queryString = Object.keys(params)
        .filter((key) => params[key] !== null && params[key] !== undefined && params[key] !== '' && !Number.isNaN(params[key]))
        .map((key) => `${key}=${params[key]?.toString()}`)
        .join('&');

    return queryString ? `?${queryString}` : '';
}

export function cleanObject<T extends AnyObject>(obj?: T): T | undefined {
    if (!obj) return undefined;

    if (Array.isArray(obj)) {
        return obj.map((item) => {
            if (typeof item === 'object' && item !== null) {
                return cleanObject(item as AnyObject);
            }
            return item === '' ? null : (item as unknown);
        }) as unknown as T;
    }

    const cleanedObj: AnyObject = {};

    Object.entries(obj).forEach(([key, value]) => {
        if (value && typeof value === 'object' && !Array.isArray(value)) {
            const nestedCleaned = cleanObject(value as AnyObject);
            if (nestedCleaned) cleanedObj[key] = nestedCleaned;
            return;
        }

        if (Array.isArray(value)) {
            cleanedObj[key] = value.map((item) => {
                if (typeof item === 'object' && item !== null) {
                    return cleanObject(item as AnyObject);
                }
                return item === '' ? null : (item as unknown);
            });
            return;
        }

        if (value === '') {
            cleanedObj[key] = null;
        } else if (value !== undefined) {
            cleanedObj[key] = value;
        }
    });

    return cleanedObj as T;
}

export function getValidationError(name: string, validationErrors: ValidationError[] | null): ValidationError | undefined {
    if (!validationErrors) return undefined;
    return validationErrors.find((err) => err.field === name);
}

export function getValidationErrorMessage(name: string, validationErrors: ValidationError[] | null): string | undefined {
    return getValidationError(name, validationErrors)?.message;
}

export function getFieldErrorsFromValidationErrors<T extends FieldValues>(
    validationErrors: ValidationError[],
    form: UseFormReturn<T>
): void {
    validationErrors.forEach((error) => {
        form.setError(error.field as Path<T>, {
            message:
                getValidationErrorMessage(snakeCase(error.field), validationErrors) ??
                getValidationErrorMessage(error.field, validationErrors),
        });
    });
}
