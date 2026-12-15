import type { ComponentProps, JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { IconType } from '@/components/types/IconType';
import type { PaddingSize } from '@/components/types/PaddingSize';
import Label from '@/components/ui/Label';
import { cn } from '@/components/utils';

import Icon from '../Icon';

export type TextAreaProps = ComponentProps<'textarea'> & {
    label?: string;
    prefixIcon?: IconType;
    prefixIconClassName?: string;
    prefixPadding?: Adaptive<PaddingSize>;
    suffixIcon?: IconType;
    suffixIconClassName?: string;
    suffixPadding?: Adaptive<PaddingSize>;
};

export default function TextArea({
    className,
    label,
    prefixIcon,
    prefixIconClassName,
    prefixPadding = '6xl',
    suffixIcon,
    suffixIconClassName,
    suffixPadding = '6xl',
    ...props
}: TextAreaProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'w-full border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Mini Components
    // ----------------------------------------------------------------------------------------------------
    function Input(): JSX.Element {
        return (
            <div className="relative w-full" data-testid={testIds.textArea.base}>
                {prefixIcon && (
                    <Icon
                        icon={prefixIcon}
                        testId={testIds.textArea.prefixIcon}
                        className={cn('absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground', prefixIconClassName)}
                    />
                )}

                <textarea
                    data-slot="input"
                    data-testid={testIds.textArea.input}
                    className={cn(
                        baseClasses,
                        prefixIcon && composeStartPaddingClasses(prefixPadding),
                        suffixIcon && composeEndPaddingClasses(suffixPadding),
                        className
                    )}
                    {...props}
                />

                {suffixIcon && (
                    <Icon
                        icon={suffixIcon}
                        testId={testIds.textArea.suffixIcon}
                        className={cn('absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground', suffixIconClassName)}
                    />
                )}
            </div>
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (label) {
        return (
            <div className="grid w-full items-center gap-3" data-testid={testIds.textArea.base}>
                <Label htmlFor={props.id} data-testid={testIds.textArea.label}>
                    {label}
                </Label>
                {Input()}
            </div>
        );
    }

    return Input();
}
