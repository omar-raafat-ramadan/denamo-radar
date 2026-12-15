import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import VStack from '@/components/layout/VStack';
import { DateInput as DateInputComponent } from '@/components/ui/DateInput';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

type DateInputProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    placeholder: string;
    className?: string;
    isRequired?: boolean;
    label?: string;
    disabled?: boolean;
    minDate?: Date;
    maxDate?: Date;
    showTime?: boolean;
    timeInterval?: number;
    textInputClassName?: string;
};

export default function DateInput<T extends FieldValues>({
    form,
    name,
    label,
    placeholder,
    className,
    isRequired,
    disabled,
    minDate,
    showTime,
    maxDate,
    timeInterval,
    textInputClassName,
}: DateInputProps<T>): JSX.Element {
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
                    <VStack gap={3} className="w-full">
                        {label && (
                            <FieldLabel htmlFor={name}>
                                {label} {isRequired && <span className="text-red-500">*</span>}
                            </FieldLabel>
                        )}
                        <DateInputComponent
                            date={field.value}
                            ariaInvalid={fieldState.invalid}
                            placeholder={placeholder}
                            disabled={disabled}
                            minDate={minDate}
                            maxDate={maxDate}
                            showTime={showTime}
                            timeInterval={timeInterval}
                            textInputClassName={textInputClassName}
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
