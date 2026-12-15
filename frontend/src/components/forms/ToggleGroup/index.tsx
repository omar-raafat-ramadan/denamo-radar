import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import VStack from '@/components/layout/VStack';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/ToggleGroup';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

type RankingToggleGroupProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    items: number[];
    className?: string;
    disabled?: boolean;
    label?: string;
    isRequired?: boolean;
    size?: 'sm' | 'default' | 'lg';
    spacing?: number;
    variant?: 'default' | 'outline';
};

export default function RankingToggleGroup<T extends FieldValues>({
    form,
    name,
    label,
    items,
    className,
    disabled,
    isRequired,
    variant = 'outline',
    size = 'sm',
    spacing = 2,
}: RankingToggleGroupProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    // Check if field is required
    const field = form.control._fields[name] as { _f?: { rules?: { required?: boolean | string } } } | undefined;
    const fieldRules = field?._f?.rules;
    const showRequired = isRequired ?? (fieldRules?.required === true || fieldRules?.required === '');

    return (
        <Controller
            control={form.control}
            name={name}
            disabled={disabled}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className={className}>
                    <VStack gap={2}>
                        {label && (
                            <FieldLabel>
                                {label}{showRequired && <span className="text-destructive">*</span>}
                            </FieldLabel>
                        )}
                        <ToggleGroup
                            type="single"
                            variant={variant}
                            spacing={spacing}
                            size={size}
                            disabled={disabled}
                            value={field.value != null ? String(field.value) : ''}
                            onValueChange={(value) => {
                                if (value) {
                                    field.onChange(Number(value));
                                }
                            }}
                        >
                            {items.map((item) => (
                                <ToggleGroupItem
                                    key={item}
                                    value={item.toString()}
                                    aria-label={item.toString()}
                                    className="data-[state=on]:bg-secondary data-[state=on]:*:[svg]:fill-accent-500 data-[state=on]:*:[svg]:stroke-accent-500"
                                >
                                    {item.toString()}
                                </ToggleGroupItem>
                            ))}
                        </ToggleGroup>
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </VStack>
                </Field>
            )}
        />
    );
}
