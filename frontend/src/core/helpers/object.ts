import { snakeCase } from 'change-case';
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';

import type { ValidationError } from '@/core/http/types/ValidationError';

export type AnyObject = Record<string, unknown>;

function isPlainObject(value: unknown): value is AnyObject {
    if (!value || typeof value !== 'object') return false;
    const proto = Object.getPrototypeOf(value);
    return proto === Object.prototype || proto === null;
}

export function toQueryString(params: Record<string, unknown>): string {
    const searchParams = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
        if (value === null || value === undefined || value === '' || Number.isNaN(value)) {
            continue;
        }
        searchParams.append(key, String(value));
    }

    const queryString = searchParams.toString();
    return queryString ? `?${queryString}` : '';
}

export function cleanObject<T extends AnyObject>(obj?: T): T | undefined {
    if (!obj) return undefined;

    if (Array.isArray(obj)) {
        return obj.map((item) => {
            if (isPlainObject(item)) {
                return cleanObject(item);
            }
            return item === '' ? null : (item as unknown);
        }) as unknown as T;
    }

    if (!isPlainObject(obj)) return obj;

    const cleanedObj: AnyObject = {};

    Object.entries(obj).forEach(([key, value]) => {
        if (isPlainObject(value)) {
            const nestedCleaned = cleanObject(value);
            if (nestedCleaned) cleanedObj[key] = nestedCleaned;
            return;
        }

        if (Array.isArray(value)) {
            cleanedObj[key] = value.map((item) => {
                if (isPlainObject(item)) {
                    return cleanObject(item);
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
