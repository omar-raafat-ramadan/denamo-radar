import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import VStack from '@/components/layout/VStack';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import RadioGroupComponent from '@/components/ui/RadioGroup';
import type { RadioGroupOptions } from '@/components/ui/RadioGroup/types/RadioGroupOptions';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

type FormRadioGroupProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    options: RadioGroupOptions[];
    label?: string;
    description?: string;   
    disabled?: boolean;
    className?: string;
    itemClassName?: string;
    optionClassName?: string;
    direction?: 'horizontal' | 'vertical';
    fontColor?: Adaptive<Color>;
    indicatorColor?: Adaptive<Color>;
    isRequired?: boolean;
};

export default function RadioGroup<T extends FieldValues>({
    form,
    name,
    label,
    description,
    options,
    className,
    itemClassName,
    optionClassName,
    disabled,
    direction = 'horizontal',
    fontColor,
    indicatorColor,
    isRequired,
}: FormRadioGroupProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Controller
            name={name}
            control={form.control}
            disabled={disabled}
            render={({ field, fieldState }) => {
                // Find the option id that matches the current field value
                const selectedOption = options.find((option) => option.value === field.value);
                const selectedOptionId = selectedOption?.id;

                // Handle value change: map option id back to option value
                function handleValueChange(optionId: string | boolean): void {
                    // RadioGroup always passes the option id as a string
                    const id = String(optionId);
                    const option = options.find((opt) => opt.id === id);
                    if (option) {
                        field.onChange(option.value);
                    }
                }

                return (
                    <Field data-invalid={fieldState.invalid} className={className}>
                        <VStack gap={2} alignItems="end" justify="end">
                            {label && (
                                <FieldLabel htmlFor={name}>
                                    <span>{label}{isRequired && <span className="text-destructive ml-1">*</span>}</span>
                                </FieldLabel>
                            )}
                            {description && <p className="text-sm text-muted-foreground ">{description}</p>}
                            <RadioGroupComponent
                                options={options}
                                value={selectedOptionId}
                                direction={direction}
                                fontColor={fontColor}
                                indicatorColor={indicatorColor}
                                aria-invalid={fieldState.invalid}
                                isDisabled={disabled}
                                className={className}
                                itemClassName={itemClassName}
                                optionClassName={optionClassName}
                                onValueChange={handleValueChange}
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </VStack>
                    </Field>
                );
            }}
        />
    );
}
