import type { JSX, ReactNode } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import type { FileUploadRules } from '@/components/ui/FileDropzone';
import FileDropzone from '@/components/ui/FileDropzone';

import { Field, FieldDescription, FieldError, FieldLabel } from '../../ui/Field';

type FileUploadProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    rules: FileUploadRules;
    label?: string;
    title?: string;
    description?: ReactNode;
    isRequired?: boolean;
    disabled?: boolean;
    className?: string;
};

export default function FileUpload<T extends FieldValues>({
    form,
    name,
    rules,
    label,
    title,
    description,
    isRequired,
    disabled,
    className,
}: FileUploadProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className={className}>
                    {label && (
                        <FieldLabel htmlFor={name}>
                            <span>
                                {label}
                                {isRequired && <span className="text-destructive ml-1">*</span>}
                            </span>
                        </FieldLabel>
                    )}
                    <FileDropzone
                        id={name}
                        value={Array.isArray(field.value) ? (field.value as File[]) : []}
                        rules={rules}
                        title={title}
                        isInvalid={fieldState.invalid}
                        isDisabled={disabled}
                        onChange={(files) => {
                            field.onChange(files);
                            if (fieldState.isTouched || form.formState.isSubmitted) void form.trigger(name);
                        }}
                    />
                    {description && !fieldState.invalid && <FieldDescription>{description}</FieldDescription>}
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
            )}
        />
    );
}
