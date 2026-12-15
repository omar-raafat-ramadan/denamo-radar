import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import TextInputComponent from '@/components/ui/TextInput';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

type TextInputProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    placeholder: string;
    type: string;
    className?: string;
    label?: string;
    disabled?: boolean;
    autoComplete?: string;
    disabledForPermission?: boolean;
    isRequired?: boolean;
    forceUppercase?: boolean;
};

export default function TextInput<T extends FieldValues>({
    form,
    name,
    label,
    placeholder,
    type,
    className,
    disabled,
    autoComplete,
    disabledForPermission,
    isRequired,
    forceUppercase,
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
                    <TextInputComponent
                        {...field}
                        value={field.value ?? ''}
                        disabledForPermission={disabledForPermission}
                        id={name}
                        aria-invalid={fieldState.invalid}
                        placeholder={placeholder}
                        autoComplete={autoComplete}
                        type={type}
                        disabled={disabled}
                        className="w-full"
                        onChange={(event) => {
                            const nextValue = forceUppercase ? event.target.value.toUpperCase() : event.target.value;
                            field.onChange(nextValue);
                        }}
                    />
                    {/* <div className="min-h-[20px]"> */}
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    {/* </div> */}
                    {/* </VStack> */}
                </Field>
            )}
        />
    );
}
