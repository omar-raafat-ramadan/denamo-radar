import type { JSX, ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import { toneClasses } from '@/components/constants/toneClasses';
import type { Tone } from '@/components/types/Tone';
import { cn } from '@/components/utils';

import { Field, FieldError, FieldLabel } from '../../ui/Field';

export type RadioCardOption = {
    value: string;
    label: string;
    description?: string;
    icon?: LucideIcon;
    tone?: Tone;
};

type RadioCardsProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    options: readonly RadioCardOption[];
    label?: string;
    description?: ReactNode;
    isRequired?: boolean;
    /** `card` for rich options with icon/description, `pill` for short inline choices. */
    variant?: 'card' | 'pill';
    disabled?: boolean;
    className?: string;
};

export default function RadioCards<T extends FieldValues>({
    form,
    name,
    options,
    label,
    description,
    isRequired,
    variant = 'card',
    disabled = false,
    className,
}: RadioCardsProps<T>): JSX.Element {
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
                        <FieldLabel id={`${name}-label`}>
                            <span>
                                {label}
                                {isRequired && <span className="text-destructive ml-1">*</span>}
                            </span>
                        </FieldLabel>
                    )}
                    {description && <p className="-mt-1 text-sm text-muted-foreground">{description}</p>}
                    <div
                        role="radiogroup"
                        aria-labelledby={label ? `${name}-label` : undefined}
                        aria-invalid={fieldState.invalid}
                        aria-disabled={disabled}
                        className={cn(variant === 'card' ? 'grid grid-cols-1 gap-3 sm:grid-cols-2' : 'flex flex-wrap gap-2')}
                    >
                        {options.map((option) => {
                            const isSelected = field.value === option.value;
                            const Icon = option.icon;
                            const tone = toneClasses[option.tone ?? 'blue'];

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    role="radio"
                                    aria-checked={isSelected}
                                    disabled={disabled}
                                    onClick={() => field.onChange(option.value)}
                                    onBlur={field.onBlur}
                                    className={cn(
                                        'relative flex items-start gap-3 rounded-xl border bg-background text-start transition-all outline-none',
                                        'hover:border-primary/40 focus-visible:ring-[3px] focus-visible:ring-ring/50',
                                        variant === 'card' ? 'p-4' : 'items-center rounded-full px-4 py-2 text-sm',
                                        isSelected && 'border-primary bg-primary/5 ring-1 ring-primary',
                                        fieldState.invalid && !field.value && 'border-destructive/60',
                                        disabled && 'cursor-not-allowed opacity-60 hover:border-border',
                                        disabled && isSelected && 'opacity-100 hover:border-primary'
                                    )}
                                >
                                    {Icon && variant === 'card' && (
                                        <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', tone.icon)}>
                                            <Icon className="size-5" />
                                        </span>
                                    )}
                                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                        <span className="font-medium">{option.label}</span>
                                        {option.description && variant === 'card' && (
                                            <span className="text-sm text-pretty text-muted-foreground">{option.description}</span>
                                        )}
                                    </span>
                                    <span
                                        aria-hidden
                                        className={cn(
                                            'flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors',
                                            variant === 'card' ? 'mt-0.5' : 'order-first',
                                            isSelected ? 'border-primary bg-primary' : 'border-input'
                                        )}
                                    >
                                        {isSelected && <span className="size-1.5 rounded-full bg-primary-foreground" />}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
            )}
        />
    );
}
