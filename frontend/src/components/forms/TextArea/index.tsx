import type { JSX, ReactNode } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import TextAreaComponent from '@/components/ui/TextArea';

import { Field, FieldDescription, FieldError, FieldLabel } from '../../ui/Field';

type TextInputProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    label?: string;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    autoComplete?: string;
    rows?: number;
    isRequired?: boolean;
    description?: ReactNode;
};

export default function TextInput<T extends FieldValues>({
    form,
    name,
    label,
    placeholder,
    className,
    disabled,
    autoComplete,
    rows,
    isRequired,
    description,
}: TextInputProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------

    return (
        <Controller
            name={name}
            control={form.control}
            disabled={disabled}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className={className}>
                    {/* <VStack gap={2} className="w-full"> */}
                    {label && (
                        <FieldLabel htmlFor={name}>
                            <span>
                                {label}
                                {isRequired && <span className="text-destructive ml-1">*</span>}
                            </span>
                        </FieldLabel>
                    )}
                    <TextAreaComponent
                        {...field}
                        id={name}
                        aria-invalid={fieldState.invalid}
                        placeholder={placeholder}
                        autoComplete={autoComplete}
                        disabled={disabled}
                        rows={rows}
                        className="w-full"
                    />
                    {description && !fieldState.invalid && <FieldDescription>{description}</FieldDescription>}
                    {/* <div className="min-h-[20px]"> */}
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    {/* </div> */}
                    {/* </VStack> */}
                </Field>
            )}
        />
    );
}
