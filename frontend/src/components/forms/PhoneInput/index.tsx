import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import VStack from '@/components/layout/VStack';
import { cn } from '@/components/utils';

import { Field, FieldError, FieldLabel } from '../../ui/Field';
import PhoneInputComponent from '../../ui/PhoneInput';

type PhoneInputProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    placeholder: string;
    className?: string;
    label?: string;
    disabled?: boolean;
    isRequired?: boolean;
};

export default function PhoneInput<T extends FieldValues>({
    form,
    name,
    label,
    placeholder,
    className,
    disabled,
    isRequired,
}: PhoneInputProps<T>): JSX.Element {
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
                    <VStack gap={2} className="w-full">
                        {label && (
                            <FieldLabel htmlFor={name}>
                                <span>{label}{isRequired && <span className="text-destructive ml-1">*</span>}</span>
                            </FieldLabel>
                        )}
                        <PhoneInputComponent
                            value={field.value}
                            aria-invalid={fieldState.invalid}
                            placeholder={placeholder}
                            className={cn('w-full', className)}
                            disabled={disabled}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </VStack>
                </Field>
            )}
        />
    );
}

