import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import VStack from '@/components/layout/VStack';
import TagsInputComponent, { TagsInputClear, TagsInputInput, TagsInputItem, TagsInputList } from '@/components/ui/TagsInput';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

type TagsInputProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    label?: string;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    maxTags?: number;
    maxTagLength?: number;
    editable?: boolean;
};

export default function TagsInput<T extends FieldValues>({
    form,
    name,
    label,
    placeholder,
    className,
    disabled,
    maxTags,
    maxTagLength,
    editable = true,
}: TagsInputProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    // Check if field is required
    const field = form.control._fields[name] as { _f?: { rules?: { required?: boolean | string } } } | undefined;
    const fieldRules = field?._f?.rules;
    const isRequired = fieldRules?.required === true || fieldRules?.required === '';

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
                                <span>
                                    {label}
                                    {isRequired && <span className="text-destructive ml-1">*</span>}
                                </span>
                            </FieldLabel>
                        )}
                        <TagsInputComponent
                            value={field.value ?? []}
                            className="w-full"
                            disabled={disabled}
                            editable={editable}
                            max={maxTags}
                            blurBehavior="add"
                            onValueChange={(value) => {
                                const limitedTags = (maxTags != null ? value.slice(0, maxTags) : value).map((tag) =>
                                    (maxTagLength != null ? tag.slice(0, maxTagLength) : tag));
                                field.onChange(limitedTags);
                            }}
                        >
                            <TagsInputList>
                                {(field.value ?? []).map((tag: string) => (
                                    <TagsInputItem
                                        key={tag}
                                        value={tag}
                                        onPointerUp={
                                            editable
                                                ? (event): void => {
                                                    event.currentTarget.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true }));
                                                }
                                                : undefined
                                        }
                                    >
                                        {tag}
                                    </TagsInputItem>
                                ))}
                                {(maxTags == null || (field.value ?? []).length < maxTags) && (
                                    <TagsInputInput placeholder={placeholder} maxLength={maxTagLength} />
                                )}
                            </TagsInputList>
                            <TagsInputClear />
                        </TagsInputComponent>
                        {fieldState.invalid && (
                            <FieldError>
                                {fieldState.error?.message ??
                                    (
                                        Object.values(fieldState.error ?? {}).find((err) => typeof err === 'object' && 'message' in err) as
                                            | { message?: string }
                                            | undefined
                                    )?.message}
                            </FieldError>
                        )}{' '}
                    </VStack>
                </Field>
            )}
        />
    );
}

export { TagsInputClear, TagsInputInput, TagsInputItem, TagsInputList };
