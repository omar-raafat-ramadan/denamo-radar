import type { JSX, ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';
import { Check } from 'lucide-react';
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import { toneClasses, toneSelectedClasses } from '@/components/constants/toneClasses';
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
    /** Columns of the card variant from the `sm` breakpoint up. Three columns stack the icon above the text. */
    columns?: 2 | 3;
    /** `tone` colors the selected card with its option's tone instead of the primary color. */
    selectedStyle?: 'primary' | 'tone';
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
    columns = 2,
    selectedStyle = 'primary',
    disabled = false,
    className,
}: RadioCardsProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const isCard = variant === 'card';
    const isStacked = isCard && columns === 3;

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
                        className={cn(isCard ? cn('grid grid-cols-1 gap-3', columns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2') : 'flex flex-wrap gap-2')}
                    >
                        {options.map((option) => {
                            const isSelected = field.value === option.value;
                            const Icon = option.icon;
                            const tone = toneClasses[option.tone ?? 'blue'];
                            const selectedTone = isCard && selectedStyle === 'tone' ? toneSelectedClasses[option.tone ?? 'blue'] : null;

                            const icon = Icon && isCard && (
                                <span
                                    className={cn(
                                        'flex size-10 shrink-0 items-center justify-center rounded-lg transition-all',
                                        isSelected && selectedTone ? selectedTone.icon : tone.icon
                                    )}
                                >
                                    <Icon className="size-5" />
                                </span>
                            );

                            const text = (
                                <span className={cn('flex min-w-0 flex-col gap-0.5', !isStacked && 'flex-1')}>
                                    <span className={cn(isCard ? 'font-semibold' : 'font-medium')}>{option.label}</span>
                                    {option.description && isCard && <span className="text-sm text-pretty text-muted-foreground">{option.description}</span>}
                                </span>
                            );

                            const indicator = (
                                <span
                                    aria-hidden
                                    className={cn(
                                        'flex shrink-0 items-center justify-center rounded-full border transition-colors',
                                        selectedTone ? 'size-5' : 'size-4',
                                        !isCard && 'order-first',
                                        isCard && !isStacked && 'mt-0.5',
                                        isSelected ? (selectedTone?.check ?? 'border-primary bg-primary') : 'border-input bg-background'
                                    )}
                                >
                                    {isSelected &&
                                        (selectedTone ? <Check className="size-3" strokeWidth={3} /> : <span className="size-1.5 rounded-full bg-primary-foreground" />)}
                                </span>
                            );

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
                                        'relative flex gap-3 rounded-xl border bg-background text-start transition-all outline-none',
                                        'focus-visible:ring-[3px] focus-visible:ring-ring/50',
                                        isCard ? cn('p-4', isStacked ? 'flex-col' : 'items-start') : 'items-center rounded-full px-4 py-2 text-sm',
                                        !isSelected && 'hover:border-foreground/20 hover:bg-muted/30',
                                        isSelected && (selectedTone ? cn(selectedTone.card, 'shadow-sm') : 'border-primary bg-primary/5 ring-1 ring-primary'),
                                        fieldState.invalid && !field.value && 'border-destructive/60',
                                        disabled && 'cursor-not-allowed opacity-60 hover:border-border hover:bg-background',
                                        disabled && isSelected && 'opacity-100'
                                    )}
                                >
                                    {isStacked ? (
                                        <>
                                            <span className="flex w-full items-start justify-between gap-3">
                                                {icon}
                                                {indicator}
                                            </span>
                                            {text}
                                        </>
                                    ) : (
                                        <>
                                            {icon}
                                            {text}
                                            {indicator}
                                        </>
                                    )}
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
