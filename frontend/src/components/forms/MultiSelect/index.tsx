import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import type { Option } from '@/components/types/Option';
import MultiSelectComponent from '@/components/ui/MultiSelect';
import { cn } from '@/components/utils';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

type MultiSelectProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    label: string;
    items: Option[];
    placeholder: string;
    emptyMessage?: string;
    className?: string;
    loading?: boolean;
    disabled?: boolean;
    truncateCount?: number;
    triggerClassName?: string;
    searchPlaceholder?: string;
    isRequired?: boolean;
    fixedItems?: Option[];
    onValuesChange?: (next: Array<string | number>, previous: Array<string | number>) => void;
};

export default function MultiSelect<T extends FieldValues>({
    form,
    name,
    label,
    items,
    placeholder,
    emptyMessage,
    className,
    loading,
    disabled,
    truncateCount,
    triggerClassName,
    searchPlaceholder,
    isRequired,
    fixedItems = [],
    onValuesChange,
}: MultiSelectProps<T>): JSX.Element {
    const uniqueFixedItems = [...new Map(fixedItems.map((item) => [item.id.toString(), item])).values()];

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Controller
            name={name}
            control={form.control}
            disabled={Boolean(disabled) || Boolean(loading)}
            render={({ field, fieldState }) => {
                const currentValue = Array.isArray(field.value) ? (field.value as Array<string | number>) : [];
                const fixedIds = new Set(uniqueFixedItems.map((item) => item.id.toString()));
                const allItems = [
                    ...uniqueFixedItems.map((item) => ({ ...item, disabled: true })),
                    ...items.filter((item) => !fixedIds.has(item.id.toString())),
                ];
                const displayValue: Array<string | number> = [
                    ...uniqueFixedItems.map((item) => item.id as string | number),
                    ...currentValue.filter((id) => !fixedIds.has(id.toString())),
                ];

                return (
                    <Field data-invalid={fieldState.invalid} className={cn('gap-3', className)}>
                        {label && (
                            <FieldLabel htmlFor={name}>
                                <span>
                                    {label}
                                    {isRequired && <span className="text-destructive ml-1">*</span>}
                                </span>
                            </FieldLabel>
                        )}
                        <MultiSelectComponent
                            items={allItems}
                            value={displayValue}
                            placeholder={placeholder}
                            truncateCount={truncateCount}
                            triggerClassName={triggerClassName}
                            isDisabled={disabled}
                            loading={loading}
                            searchPlaceholder={searchPlaceholder}
                            emptyMessage={emptyMessage}
                            ariaInvalid={fieldState.invalid}
                            onChange={(values) => {
                                const previous = currentValue;
                                const next = values.filter((id) => !fixedIds.has(id.toString()));
                                field.onChange(next);
                                onValuesChange?.(next, previous);
                            }}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                );
            }}
        />
    );
}
