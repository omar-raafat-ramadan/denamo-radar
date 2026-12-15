import type { WorkflowCondition, WorkflowOption, WorkflowValues } from '../types/WorkflowStage';

// Small helpers shared by every role's stage definitions.

export function text(values: WorkflowValues, name: string): string {
    const value = values[name];
    return typeof value === 'string' ? value.trim() : '';
}

export function labelOf(options: WorkflowOption[], id: unknown): string {
    return options.find((option) => option.id === id)?.label ?? '';
}

export function join(...parts: (string | null | undefined | false)[]): string | null {
    return parts.filter(Boolean).join(' — ') || null;
}

export function is(name: string, value: string): WorkflowCondition {
    return (values) => values[name] === value;
}

export function isNot(name: string, value: string): WorkflowCondition {
    return (values) => Boolean(values[name]) && values[name] !== value;
}

export function pick(values: WorkflowValues | undefined, keys: string[]): WorkflowValues {
    if (!values) return {};
    return Object.fromEntries(keys.filter((key) => values[key] !== undefined).map((key) => [key, values[key]]));
}

export function asStrings(value: unknown): string[] {
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string' && item.trim() !== '') : [];
}
