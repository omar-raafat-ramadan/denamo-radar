'use client';
import { useState, type JSX } from 'react';

import { EyeClosedIcon, EyeIcon } from 'lucide-react';
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import VStack from '@/components/layout/VStack';
import { Button } from '@/components/ui/Button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/InputGroup';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

type PasswordInputProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    label: string;
    placeholder: string;
    className?: string;
    disabled?: boolean;
    isRequired?: boolean;
    autoComplete?: string;
};

export default function PasswordInput<T extends FieldValues>({
    form,
    name,
    label,
    placeholder,
    className,
    disabled,
    isRequired,
    autoComplete,
}: PasswordInputProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------

    const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);

    function togglePasswordVisibility(): void {
        setIsPasswordVisible(!isPasswordVisible);
    }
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
                        <FieldLabel htmlFor={name}>
                            <span>{label}{isRequired && <span className="text-destructive ml-1">*</span>}</span>
                        </FieldLabel>
                        <InputGroup>
                            <InputGroupInput
                                {...field}
                                id={String(name)}
                                type={isPasswordVisible ? 'text' : 'password'}
                                placeholder={placeholder}
                                aria-invalid={fieldState.invalid}
                                autoComplete={autoComplete}
                            />
                            <InputGroupAddon align="inline-end" className="justify-end">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    hoverBackgroundColor="background"
                                    onClick={togglePasswordVisibility}
                                >
                                    {isPasswordVisible ? <EyeClosedIcon /> : <EyeIcon />}
                                </Button>
                            </InputGroupAddon>
                        </InputGroup>

                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </VStack>
                </Field>
            )}
        />
    );
}
