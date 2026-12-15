import type { JSX, ReactNode } from 'react';

import type { FieldValues, Path, PathValue, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import { Combobox as ComboboxComponent } from '@/components/ui/Combobox';
import { cn } from '@/components/utils';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

export type ComboboxProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    idKey: keyof T;
    labelKey: keyof T;
    placeholder: string;
    emptyMessage: string;
    options: T[];
    descriptionKey?: keyof T;
    label?: string;
    className?: string;
    loading?: boolean;
    disabled?: boolean;
    isRequired?: boolean;
    modal?: boolean;
    afterSelect?: (value: T[keyof T] | null) => void;
    onChange?: (value: T[keyof T] | null) => void;
    /** When false, hides the clear (x) button when a value is selected. Default true. */
    clearable?: boolean;
    defaultValue?: PathValue<T, Path<T>>;
    onScrollEnd?: () => void;
    loadingMore?: boolean;
    searching?: boolean;
    searchFunction?: (search: string) => void;
    renderOption?: (option: T) => ReactNode;
};

export default function Combobox<T extends FieldValues>({
    form,
    options,
    name,
    label,
    idKey,
    labelKey,
    descriptionKey,
    placeholder,
    emptyMessage,
    className,
    loading,
    disabled,
    isRequired,
    modal,
    afterSelect,
    onChange,
    clearable = true,
    defaultValue,
    onScrollEnd,
    loadingMore,
    searching,
    searchFunction,
    renderOption,
}: ComboboxProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Controller
            name={name}
            control={form.control}
            defaultValue={defaultValue}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className={cn('gap-3', className)}>
                    {label && (
                        <FieldLabel htmlFor={name}>
                            <span>
                                {label}
                                {isRequired && <span className="text-destructive ml-1">*</span>}
                            </span>
                        </FieldLabel>
                    )}
                    <ComboboxComponent<T>
                        options={options}
                        value={
                            field.value != null && field.value !== 0
                                ? ((options.find((opt) => opt[idKey] === field.value) ?? null) as T)
                                : null
                        }
                        idKey={idKey}
                        labelKey={labelKey}
                        descriptionKey={descriptionKey}
                        placeholder={placeholder}
                        emptyMessage={emptyMessage}
                        disabled={disabled ?? loading}
                        loading={loading}
                        className={className}
                        ariaInvalid={fieldState.invalid}
                        modal={modal}
                        clearable={clearable}
                        loadingMore={loadingMore}
                        searching={searching}
                        searchFunction={searchFunction}
                        renderOption={renderOption}
                        isFormField
                        hasSearch
                        onScrollEnd={onScrollEnd}
                        onChange={(value) => {
                            const newValue = value ? value[idKey] : null;
                            field.onChange(newValue);
                            onChange?.(newValue);
                            afterSelect?.(newValue);
                        }}
                        onBlur={field.onBlur}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
            )}
        />
    );
}
