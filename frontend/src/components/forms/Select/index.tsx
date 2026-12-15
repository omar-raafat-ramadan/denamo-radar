import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import SelectContent from '@/components/ui/Select/components/SelectContent';
import SelectItem from '@/components/ui/Select/components/SelectItem';
import SelectRoot from '@/components/ui/Select/components/SelectRoot';
import SelectTrigger from '@/components/ui/Select/components/SelectTrigger';
import SelectValue from '@/components/ui/Select/components/SelectValue';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

type SelectProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    options: T[];
    name: Path<T>;
    idKey: keyof T;
    labelKey: keyof T;
    placeholder: string;
    emptyMessage: string;
    label?: string;
    className?: string;
    loading?: boolean;
    disabled?: boolean;
    isRequired?: boolean;
    afterSelect?: (value: T[keyof T] | null) => void;
};

export default function Select<T extends FieldValues>({
    form,
    options,
    name,
    label,
    idKey,
    labelKey,
    placeholder,
    emptyMessage,
    className,
    loading,
    disabled,
    isRequired,
    afterSelect,
}: SelectProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------

    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className={className}>
                    {label && (
                        <FieldLabel htmlFor={name}>
                            <span>
                                {label}
                                {isRequired && <span className="text-destructive ml-1">*</span>}
                            </span>
                        </FieldLabel>
                    )}
                    <SelectRoot
                        name={field.name}
                        value={field.value != null && field.value !== 0 ? String(field.value) : undefined}
                        disabled={disabled ?? loading}
                        onValueChange={(value) => {
                            // Convert string back to number if the idKey value is a number
                            const selectedOption = options.find((opt) => String(opt[idKey]) === value);
                            if (selectedOption) {
                                field.onChange(selectedOption[idKey]);
                                afterSelect?.(selectedOption[idKey]);
                            } else {
                                field.onChange(undefined);
                                afterSelect?.(null);
                            }
                        }}
                    >
                        <SelectTrigger id={name} aria-invalid={fieldState.invalid} className="min-w-[120px]">
                            <SelectValue placeholder={placeholder} />
                        </SelectTrigger>
                        <SelectContent>
                            {options.length > 0 ? (
                                options.map((option) => (
                                    <SelectItem key={String(option[idKey])} value={String(option[idKey])}>
                                        {String(option[labelKey] ?? '')}
                                    </SelectItem>
                                ))
                            ) : (
                                <SelectItem value="__empty__" className="text-muted-foreground cursor-default" disabled>
                                    {emptyMessage}
                                </SelectItem>
                            )}
                        </SelectContent>
                    </SelectRoot>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
            )}
        />
    );
}
