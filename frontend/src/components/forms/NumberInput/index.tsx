import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import type { IconType } from '@/components/types/IconType';
import NumberInputComponent from '@/components/ui/NumberInput';
import { cn } from '@/components/utils';
import { normalizeNumbers } from '@/components/utils/number';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

const numberInputNavKeys = new Set([
    'Backspace',
    'Delete',
    'Tab',
    'ArrowLeft',
    'ArrowRight',
    'Enter',
    'Home',
    'End',
]);

type NumberInputProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    id?: string;
    placeholder?: string;
    suffixIcon?: IconType;
    suffixText?: string;
    className?: string;
    label?: string;
    disabled?: boolean;
    autoComplete?: string;
    isRequired?: boolean;
    hideError?: boolean;
    min?: number;
    max?: number;
    step?: number;
    allowDecimals?: boolean;
    direction?: 'vertical' | 'horizontal' | 'responsive';
    onChange?: (value: number | string | null) => void;
};
export default function NumberInput<T extends FieldValues>({
    form,
    name,
    id,
    label,
    suffixIcon,
    suffixText,
    placeholder,
    className,
    disabled,
    isRequired,
    autoComplete,
    hideError = false,
    min,
    max,
    step,
    allowDecimals = true,
    direction = 'vertical',
    onChange,
}: NumberInputProps<T>): JSX.Element {
    const inputId = id ?? name;
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------

    return (
        <Controller
            name={name}
            control={form.control}
            disabled={disabled}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className={className} orientation={direction}>
                    {label && (
                        <FieldLabel htmlFor={inputId} className={cn(direction === 'horizontal' && 'whitespace-nowrap shrink-0 grow-0')}>
                            <span>
                                {label}
                                {isRequired && <span className="text-destructive ml-1">*</span>}
                            </span>
                        </FieldLabel>
                    )}
                    <NumberInputComponent
                        {...field}
                        id={inputId}
                        value={field.value ?? ''}
                        suffixIcon={suffixIcon}
                        suffixText={suffixText}
                        aria-invalid={fieldState.invalid}
                        placeholder={placeholder}
                        autoComplete={autoComplete}
                        className="w-full"
                        disabled={disabled}
                        min={min}
                        max={max}
                        step={step ?? (allowDecimals ? undefined : 1)}
                        onKeyDown={(e) => {
                            if (numberInputNavKeys.has(e.key) || e.ctrlKey || e.metaKey || e.altKey) {
                                return;
                            }
                            if (allowDecimals ? /[0-9.-]/.test(e.key) : /[0-9-]/.test(e.key)) {
                                return;
                            }
                            if (allowDecimals ? /[٠-٩۰-۹٫٬،]/.test(e.key) : /[٠-٩۰-۹٬،]/.test(e.key)) {
                                return;
                            }
                            e.preventDefault();
                        }}
                        onChange={(e) => {
                            let value = normalizeNumbers(e.target.value);
                            if (!allowDecimals) {
                                value = value.replace(/\..*$/, '');
                            }
                            if (value === '') {
                                field.onChange(null);
                                onChange?.(null);
                                return;
                            }

                            const numericValue = Number(value);
                            if (
                                value === '-' ||
                                (allowDecimals &&
                                    (value === '.' || value === '-.' || value.endsWith('.') || (!Number.isNaN(numericValue) && String(numericValue) !== value)))
                            ) {
                                field.onChange(value);
                                onChange?.(value);
                                return;
                            }

                            if (!Number.isNaN(numericValue)) {
                                field.onChange(numericValue);
                                onChange?.(numericValue);
                            }
                        }}
                        onBlur={(e) => {
                            let value = normalizeNumbers(e.target.value);
                            if (!allowDecimals) {
                                value = value.replace(/\..*$/, '');
                            }
                            if (value === '' || value === '-' || value === '.' || value === '-.') {
                                field.onChange(null);
                                onChange?.(null);
                            } else {
                                const numericValue = Number(value);
                                if (!Number.isNaN(numericValue)) {
                                    const nextValue = allowDecimals ? numericValue : Math.trunc(numericValue);
                                    field.onChange(nextValue);
                                    onChange?.(nextValue);
                                }
                            }
                            field.onBlur();
                        }}
                    />
                    {!hideError && fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
            )}
        />
    );
}
