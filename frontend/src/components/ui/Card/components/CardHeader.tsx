import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { composeGapSizeClasses } from '@/components/functions/composeGapSizeClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import { cn } from '@/components/utils';

export type CardHeaderProps = React.ComponentProps<'div'> & {
    headerGap?: Adaptive<number>;
    className?: string;
    testId?: string;
};

export default function CardHeader({ headerGap, className, testId = testIds.card.header, ...props }: CardHeaderProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            data-slot="card-header"
            data-testid={testId}
            className={cn(baseClasses, headerGap && composeGapSizeClasses(headerGap), className)}
            {...props}
        />
    );
}
