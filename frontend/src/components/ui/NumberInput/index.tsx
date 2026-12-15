import type { ChangeEvent, ComponentProps, JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { IconType } from '@/components/types/IconType';
import type { PaddingSize } from '@/components/types/PaddingSize';
import Label from '@/components/ui/Label';
import { cn } from '@/components/utils';
import { normalizeNumbers } from '@/components/utils/number';

import Icon from '../Icon';

export type NumberInputProps = ComponentProps<'input'> & {
    label?: string;
    prefixIcon?: IconType;
    prefixIconClassName?: string;
    prefixPadding?: Adaptive<PaddingSize>;
    suffixIcon?: IconType;
    suffixText?: string;
    suffixIconClassName?: string;
    suffixPadding?: Adaptive<PaddingSize>;
    min?: number;
    max?: number;
    step?: number;
    hideSpinner?: boolean;
};

export default function NumberInput({
    className,
    label,
    prefixIcon,
    prefixIconClassName,
    prefixPadding = '6xl',
    suffixIcon,
    suffixIconClassName,
    suffixText,
    suffixPadding = '6xl',
    min,
    max,
    step,
    hideSpinner = true,
    ...props
}: NumberInputProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { onChange, ...restProps } = props;

    const baseClasses =
        'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm';
    const focusClasses = 'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]';
    const invalidClasses = 'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive';
    const spinnerHiddenClasses =
        '[&::-webkit-outer-spin-button]:!appearance-none [&::-webkit-inner-spin-button]:!appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-inner-spin-button]:m-0 [appearance:textfield] [&::-webkit-outer-spin-button]:[display:none] [&::-webkit-inner-spin-button]:[display:none] [-moz-appearance:textfield]';

    // --------------------------------------------------------------
    // MARK: Functions
    // --------------------------------------------------------------
    function handleChange(event: ChangeEvent<HTMLInputElement>): void {
        const normalizedValue = normalizeNumbers(event.target.value);
        if (normalizedValue !== event.target.value) {
            event.target.value = normalizedValue;
        }

        onChange?.(event);
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Mini Components
    // ----------------------------------------------------------------------------------------------------
    function Input(): JSX.Element {
        return (
            <div className="relative w-full" data-testid={testIds.numberInput.base}>
                {prefixIcon && (
                    <Icon
                        icon={prefixIcon}
                        testId={testIds.numberInput.prefix}
                        className={cn('absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground', prefixIconClassName)}
                    />
                )}

                <input
                    min={min}
                    max={max}
                    step={step}
                    data-slot="input"
                    data-testid={testIds.numberInput.text}
                    type="text"
                    inputMode="decimal"
                    className={cn(
                        baseClasses,
                        focusClasses,
                        invalidClasses,
                        hideSpinner && spinnerHiddenClasses,
                        prefixIcon && composeStartPaddingClasses(prefixPadding),
                        (suffixIcon || suffixText) && composeEndPaddingClasses(suffixPadding),
                        className
                    )}
                    onChange={handleChange}
                    {...restProps}
                />

                {suffixIcon && (
                    <Icon
                        icon={suffixIcon}
                        testId={testIds.numberInput.suffix}
                        className={cn('absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground rtl:left-3 rtl:right-auto', suffixIconClassName)}
                    />
                )}
                {suffixText && (
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground rtl:left-3 rtl:right-auto">
                        {suffixText}
                    </span>
                )}
            </div>
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (label) {
        return (
            <div className="grid w-full items-center gap-3" data-testid={testIds.numberInput.base}>
                <Label htmlFor={props.id} data-testid={testIds.label.base}>
                    {label}
                </Label>
                {Input()}
            </div>
        );
    }

    return Input();
}
