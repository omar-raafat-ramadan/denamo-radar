import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeFontSizeClasses } from '@/components/functions/composeFontSizeClasses';
import { composeFontWeightClasses } from '@/components/functions/composeFontWeightClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';
import { cn } from '@/components/utils';

export type AlertTitleProps = Omit<React.ComponentProps<'div'>, 'title'> & {
    titleFontSize?: Adaptive<FontSize>;
    titleFontColor?: Adaptive<Color>;
    titleFontWeight?: Adaptive<FontWeight>;
    testId?: string;
};
export default function AlertTitle({
    testId = testIds.alert.title,
    className,
    titleFontSize,
    titleFontColor,
    titleFontWeight,
    ...props
}: AlertTitleProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            data-slot="alert-title"
            data-testid={testId}
            className={cn(
                baseClasses,
                titleFontSize && composeFontSizeClasses(titleFontSize),
                titleFontColor && composeFontColorClasses(titleFontColor),
                titleFontWeight && composeFontWeightClasses(titleFontWeight),
                className
            )}
            {...props}
        />
    );
}
