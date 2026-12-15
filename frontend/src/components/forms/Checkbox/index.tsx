import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import CheckboxComponent from '../../ui/Checkbox';
import { Field, FieldError } from '../../ui/Field';

type FormCheckboxProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    label: string;
    description?: string | JSX.Element;
    className?: string;
    isDisabled?: boolean;
};

export default function Checkbox<T extends FieldValues>({
    form,
    name,
    label,
    description,
    className,
    isDisabled,
}: FormCheckboxProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Controller
            name={name}
            control={form.control}
            disabled={isDisabled}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className={className}>
                    <CheckboxComponent
                        id={name}
                        aria-invalid={fieldState.invalid}
                        checked={!!field.value}
                        isDisabled={isDisabled}
                        label={label}
                        description={description}
                        onCheckedChange={field.onChange}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
            )}
        />
    );
}
