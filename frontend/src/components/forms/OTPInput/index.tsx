import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import VStack from '@/components/layout/VStack';
import OTPInputComponent from '@/components/ui/OTPInput';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

type OTPInputProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    label?: string;
    className?: string;
    disabled?: boolean;
    maxLength?: number;
    groupCount?: number;
    hasSeparator?: boolean;
    isRequired?: boolean;
};

export default function OTPInput<T extends FieldValues>({
    form,
    name,
    label,
    className,
    disabled,
    maxLength = 6,
    groupCount = 2,
    hasSeparator = true,
    isRequired,
}: OTPInputProps<T>): JSX.Element {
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
                        <OTPInputComponent
                            value={field.value ?? ''}
                            maxLength={maxLength}
                            groupCount={groupCount}
                            hasSeparator={hasSeparator}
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

