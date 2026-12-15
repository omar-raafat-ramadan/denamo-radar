import type { JSX, ReactNode } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import SelectContent from '@/components/ui/Select/components/SelectContent';
import SelectItem from '@/components/ui/Select/components/SelectItem';
import SelectRoot from '@/components/ui/Select/components/SelectRoot';
import SelectTrigger from '@/components/ui/Select/components/SelectTrigger';
import SelectValue from '@/components/ui/Select/components/SelectValue';

import { Field, FieldDescription, FieldError, FieldLabel } from '../../ui/Field';

type SelectProps<T extends FieldValues, O extends object> = {
    form: UseFormReturn<T>;
    options: readonly O[];
    name: Path<T>;
    idKey: keyof O;
    labelKey: keyof O;
    placeholder: string;
    emptyMessage: string;
    label?: string;
    description?: ReactNode;
    className?: string;
    loading?: boolean;
    disabled?: boolean;
    isRequired?: boolean;
    afterSelect?: (value: O[keyof O] | null) => void;
};

export default function Select<T extends FieldValues, O extends object>({
    form,
    options,
    name,
    label,
    description,
    idKey,
    labelKey,
    placeholder,
    emptyMessage,
    className,
    loading,
    disabled,
    isRequired,
    afterSelect,
}: SelectProps<T, O>): JSX.Element {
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
                        value={field.value != null && field.value !== 0 ? String(field.value) : ''}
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
                        <SelectTrigger id={name} aria-invalid={fieldState.invalid} className="w-full min-w-[120px]" onBlur={field.onBlur}>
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
                    {description && !fieldState.invalid && <FieldDescription>{description}</FieldDescription>}
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
            )}
        />
    );
}
