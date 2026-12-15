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

export type CardDescriptionProps = React.ComponentProps<'div'> & {
    descriptionFontColor?: Adaptive<Color>;
    descriptionFontSize?: Adaptive<FontSize>;
    descriptionFontWeight?: Adaptive<FontWeight>;
    className?: string;
    testId?: string;
};
export default function CardDescription({
    descriptionFontColor,
    descriptionFontSize,
    descriptionFontWeight,
    className,
    testId = testIds.card.description,
    ...props
}: CardDescriptionProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'text-sm text-muted-foreground';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            data-slot="card-description"
            data-testid={testId}
            className={cn(
                baseClasses,
                descriptionFontColor && composeFontColorClasses(descriptionFontColor),
                descriptionFontSize && composeFontSizeClasses(descriptionFontSize),
                descriptionFontWeight && composeFontWeightClasses(descriptionFontWeight),
                className
            )}
            {...props}
        />
    );
}
