import { requiredMessage } from '@/features/requests/functions/buildRequestFormSchema';

import type { WorkflowContext, WorkflowField, WorkflowStage, WorkflowValues } from '../types/WorkflowStage';

export function isFieldVisible(field: WorkflowField, values: WorkflowValues, context: WorkflowContext): boolean {
    return field.showWhen ? field.showWhen(values, context) : true;
}

export function isFieldRequired(field: WorkflowField, values: WorkflowValues, context: WorkflowContext): boolean {
    return typeof field.required === 'function' ? field.required(values, context) : Boolean(field.required);
}

/** Only the values of fields that are currently visible, without read-only fields. Hidden answers are dropped. */
export function pickVisibleValues(stage: WorkflowStage, values: WorkflowValues, context: WorkflowContext): WorkflowValues {
    const visible: WorkflowValues = {};
    for (const field of stage.fields) {
        if (field.kind === 'readonly' || !isFieldVisible(field, values, context)) continue;
        if (field.name in values) visible[field.name] = values[field.name];
    }
    return visible;
}

function isEmpty(field: WorkflowField, value: unknown): boolean {
    switch (field.kind) {
        case 'text':
        case 'textarea':
            return typeof value !== 'string' || value.trim() === '';
        case 'number':
            return value === null || value === undefined || value === '' || Number.isNaN(Number(value));
        case 'date':
            return !(value instanceof Date) || Number.isNaN(value.getTime());
        case 'checkbox':
            return value !== true;
        case 'list':
            return !Array.isArray(value) || value.every((item) => String(item ?? '').trim() === '');
        case 'file':
            return !Array.isArray(value) || value.length === 0;
        default:
            return value === null || value === undefined || value === '';
    }
}

function isValidUrl(value: string): boolean {
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
        return false;
    }
}

/**
 * Returns `{ fieldName: message }` for everything that is wrong. One source of truth for the form (via the zod schema)
 * and the mock API, so both enforce the same "required if…" rules from the spec.
 */
export function validateWorkflowValues(stage: WorkflowStage, values: WorkflowValues, context: WorkflowContext): Record<string, string> {
    const errors: Record<string, string> = {};

    for (const field of stage.fields) {
        if (field.kind === 'readonly' || !isFieldVisible(field, values, context)) continue;
        const value = values[field.name];

        if (field.kind === 'checklist') {
            const checked = Array.isArray(value) ? value : [];
            const mustCheckAll = typeof field.requireAll === 'function' ? field.requireAll(values, context) : Boolean(field.requireAll);
            const items = typeof field.items === 'function' ? field.items(context) : field.items;
            if (mustCheckAll && items.some((item) => !checked.includes(item))) {
                errors[field.name] = 'Check every item to continue.';
            }
            continue;
        }

        if (isFieldRequired(field, values, context) && isEmpty(field, value)) {
            errors[field.name] = field.kind === 'checkbox' ? 'Confirm this to continue.' : field.kind === 'list' ? 'Add at least one item.' : requiredMessage;
            continue;
        }

        if (field.kind === 'text' && field.inputType === 'url' && typeof value === 'string' && value.trim() !== '' && !isValidUrl(value.trim())) {
            errors[field.name] = 'Enter a valid link starting with https://';
        }
        if (field.kind === 'number' && !isEmpty(field, value) && field.min !== undefined && Number(value) < field.min) {
            errors[field.name] = `Enter ${field.min} or more.`;
        }
    }

    // Stage-specific rules only run on visible answers so they never fire for hidden fields.
    const crossFieldErrors = stage.validate?.(pickVisibleValues(stage, values, context), context) ?? {};
    for (const [name, message] of Object.entries(crossFieldErrors)) {
        if (!(name in errors)) errors[name] = message;
    }

    return errors;
}
