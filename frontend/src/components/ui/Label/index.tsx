'use client';

import type { JSX } from 'react';

import * as LabelPrimitive from '@radix-ui/react-label';

import { testIds } from '@/components/constants/testIds';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeFontSizeClasses } from '@/components/functions/composeFontSizeClasses';
import { composeFontWeightClasses } from '@/components/functions/composeFontWeightClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';
import { cn } from '@/components/utils';

export type LabelProps = React.ComponentProps<typeof LabelPrimitive.Root> & {
    textSize?: Adaptive<FontSize>;
    textWeight?: Adaptive<FontWeight>;
    textColor?: Adaptive<Color>;
    testId?: string;
};

export default function Label({
    className,
    textSize,
    textWeight,
    textColor,
    testId = testIds.label.base,
    ...props
}: LabelProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'flex items-center text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <LabelPrimitive.Root
            data-slot="label"
            data-testid={testId}
            className={cn(
                baseClasses,
                className,
                textWeight && composeFontWeightClasses(textWeight),
                textSize && composeFontSizeClasses(textSize),
                textColor && composeFontColorClasses(textColor)
            )}
            {...props}
        />
    );
}
