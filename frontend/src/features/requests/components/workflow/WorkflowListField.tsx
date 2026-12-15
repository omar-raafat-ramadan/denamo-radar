'use client';

import type { JSX } from 'react';

import { Plus, X } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import { Button } from '@/components/ui/Button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/Field';
import TextArea from '@/components/ui/TextArea';

import type { WorkflowValues } from '../../types/WorkflowStage';

const maxItems = 10;

type WorkflowListFieldProps = {
    form: UseFormReturn<WorkflowValues>;
    name: string;
    label: string;
    itemLabel: string;
    placeholder?: string;
    description?: string;
    isRequired?: boolean;
    disabled?: boolean;
};

/** A list of short text items the user can add to and remove from (for example acceptance criteria). */
export default function WorkflowListField({ form, name, label, itemLabel, placeholder, description, isRequired, disabled }: WorkflowListFieldProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => {
                const items: string[] = Array.isArray(field.value) && field.value.length > 0 ? field.value : [''];

                function update(index: number, value: string): void {
                    field.onChange(items.map((item, itemIndex) => (itemIndex === index ? value : item)));
                }

                return (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>
                            <span>
                                {label}
                                {isRequired && <span className="ml-1 text-destructive">*</span>}
                            </span>
                        </FieldLabel>
                        {description && !fieldState.invalid && <FieldDescription>{description}</FieldDescription>}
                        <ol className="flex flex-col gap-2">
                            {items.map((item, index) => (
                                <li key={index} className="flex items-start gap-2">
                                    <span className="mt-2 flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground tabular-nums">
                                        {index + 1}
                                    </span>
                                    <TextArea
                                        value={item}
                                        rows={1}
                                        disabled={disabled}
                                        aria-label={`${label} ${index + 1}`}
                                        aria-invalid={fieldState.invalid}
                                        placeholder={placeholder}
                                        className="min-h-10 flex-1"
                                        onChange={(event) => update(index, event.target.value)}
                                        onBlur={field.onBlur}
                                    />
                                    {items.length > 1 && (
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label={`Remove ${itemLabel} ${index + 1}`}
                                            disabled={disabled}
                                            onClick={() => field.onChange(items.filter((_, itemIndex) => itemIndex !== index))}
                                        >
                                            <X className="size-4" />
                                        </Button>
                                    )}
                                </li>
                            ))}
                        </ol>
                        <div>
                            <Button type="button" variant="outline" size="sm" disabled={disabled || items.length >= maxItems} onClick={() => field.onChange([...items, ''])}>
                                <Plus className="size-4" /> Add {itemLabel}
                            </Button>
                        </div>
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                );
            }}
        />
    );
}
