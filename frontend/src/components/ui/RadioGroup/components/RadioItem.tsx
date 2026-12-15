import type { JSX } from 'react';

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';

import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeFocusRingColorClasses } from '@/components/functions/composeFocusRingColorClasses';
import { composeFocusRingOffsetClasses } from '@/components/functions/composeFocusRingOffsetClasses';
import { composeFocusRingSizeClasses } from '@/components/functions/composeFocusRingSizeClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FocusRingOffset } from '@/components/types/FocusRingOffset';
import type { FocusRingSize } from '@/components/types/FocusRingSize';
import type { Shadow } from '@/components/types/Shadow';
import { cn } from '@/components/utils';

export type RadioItemProps = React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
    backgroundColor?: Adaptive<Color>;
    focusRingOffset?: Adaptive<FocusRingOffset>;
    focusRingSize?: Adaptive<FocusRingSize>;
    focusRingColor?: Adaptive<Color>;
    shadow?: Adaptive<Shadow>;
    indicatorColor?: Adaptive<Color>;
    itemClassName?: string;
};
export function RadioGroupItem({
    className,
    itemClassName,
    backgroundColor,
    focusRingOffset,
    focusRingSize,
    focusRingColor,
    shadow,
    indicatorColor,
    ...props
}: RadioItemProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50';
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <RadioGroupPrimitive.Item
            data-slot="radio-group-item"
            data-testid={testIds.radioGroup.item}
            className={cn(
                baseClasses,
                backgroundColor && composeBackgroundColorClasses(backgroundColor),
                focusRingOffset && composeFocusRingOffsetClasses(focusRingOffset),
                focusRingSize && composeFocusRingSizeClasses(focusRingSize),
                focusRingColor && composeFocusRingColorClasses(focusRingColor),
                shadow && composeShadowClasses(shadow),
                itemClassName,
                className
            )}
            {...props}
        >
            <RadioGroupPrimitive.Indicator
                data-slot="radio-group-indicator"
                data-testid={testIds.radioGroup.indicator}
                className="relative flex items-center justify-center"
            >
                <div
                    className={cn(
                        'absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full',
                        indicatorColor ? composeBackgroundColorClasses(indicatorColor) : 'bg-primary'
                    )}
                />
            </RadioGroupPrimitive.Indicator>
        </RadioGroupPrimitive.Item>
    );
}
