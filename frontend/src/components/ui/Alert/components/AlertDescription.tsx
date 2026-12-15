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

export type AlertDescriptionProps = Omit<React.ComponentProps<'div'>, 'description'> & {
    descriptionFontSize?: Adaptive<FontSize>;
    descriptionFontColor?: Adaptive<Color>;
    descriptionFontWeight?: Adaptive<FontWeight>;
    testId?: string;
};

// ----------------------------------------------------------------------------------------------------
// MARK: Component Props
// ----------------------------------------------------------------------------------------------------
export default function AlertDescription({
    descriptionFontSize,
    descriptionFontColor,
    descriptionFontWeight,
    testId = testIds.alert.description,
    className,
    ...props
}: AlertDescriptionProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            data-slot="alert-description"
            data-testid={testId}
            className={cn(
                baseClasses,
                descriptionFontSize && composeFontSizeClasses(descriptionFontSize),
                descriptionFontColor && composeFontColorClasses(descriptionFontColor),
                descriptionFontWeight && composeFontWeightClasses(descriptionFontWeight),
                className
            )}
            {...props}
        />
    );
}
