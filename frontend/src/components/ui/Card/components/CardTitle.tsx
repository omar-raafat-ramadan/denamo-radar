import type { JSX } from 'react';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeFontSizeClasses } from '@/components/functions/composeFontSizeClasses';
import { composeFontWeightClasses } from '@/components/functions/composeFontWeightClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';
import { cn } from '@/components/utils';

export type CardTitleProps = React.ComponentProps<'div'> & {
    titleFontColor?: Adaptive<Color>;
    titleFontSize?: Adaptive<FontSize>;
    titleFontWeight?: Adaptive<FontWeight>;
    className?: string;
    testId?: string;
};

export default function CardTitle({
    titleFontColor,
    titleFontSize = componentsConfig.card.title.fontSize,
    titleFontWeight = componentsConfig.card.title.fontWeight,
    className,
    testId = testIds.card.title,
    ...props
}: CardTitleProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'leading-none';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            data-slot="card-title"
            data-testid={testId}
            className={cn(
                baseClasses,
                titleFontColor && composeFontColorClasses(titleFontColor),
                composeFontSizeClasses(titleFontSize),
                composeFontWeightClasses(titleFontWeight),
                className
            )}
            {...props}
        />
    );
}
