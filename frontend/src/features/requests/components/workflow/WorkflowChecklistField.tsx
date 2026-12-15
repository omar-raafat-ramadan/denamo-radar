'use client';

import type { JSX } from 'react';

import type { UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import Checkbox from '@/components/ui/Checkbox';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/Field';
import { cn } from '@/components/utils';

import type { WorkflowValues } from '../../types/WorkflowStage';

type WorkflowChecklistFieldProps = {
    form: UseFormReturn<WorkflowValues>;
    name: string;
    label: string;
    items: string[];
    description?: string;
    disabled?: boolean;
};

export default function WorkflowChecklistField({ form, name, label, items, description, disabled }: WorkflowChecklistFieldProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => {
                const checked: string[] = Array.isArray(field.value) ? field.value : [];
                const completedCount = items.filter((item) => checked.includes(item)).length;
                const isComplete = items.length > 0 && completedCount === items.length;

                function toggle(item: string, isChecked: boolean): void {
                    const next = new Set(checked);
                    if (isChecked) next.add(item);
                    else next.delete(item);
                    field.onChange(items.filter((candidate) => next.has(candidate)));
                }

                return (
                    <Field data-invalid={fieldState.invalid}>
                        <div className="flex items-center justify-between gap-3">
                            <FieldLabel>{label}</FieldLabel>
                            <span
                                className={cn(
                                    'rounded-full px-2 py-0.5 text-xs font-medium tabular-nums',
                                    isComplete ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-muted text-muted-foreground'
                                )}
                            >
                                {completedCount} of {items.length} completed
                            </span>
                        </div>
                        {description && !fieldState.invalid && <FieldDescription>{description}</FieldDescription>}
                        <ul className={cn('divide-y overflow-hidden rounded-xl border bg-background', fieldState.invalid && 'border-destructive/60')}>
                            {items.map((item, index) => (
                                <li key={item} className={cn('px-3.5 py-3 transition-colors', checked.includes(item) && 'bg-emerald-500/5')}>
                                    <Checkbox
                                        id={`${name}-${index}`}
                                        checked={checked.includes(item)}
                                        onCheckedChange={(value) => toggle(item, value === true)}
                                        label={item}
                                        isDisabled={disabled}
                                    />
                                </li>
                            ))}
                        </ul>
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                );
            }}
        />
    );
}
