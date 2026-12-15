import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { PaddingSize } from '@/components/types/PaddingSize';
import { cn } from '@/components/utils';

export type CardContentProps = React.ComponentProps<'div'> & {
    hPadding?: Adaptive<PaddingSize>;
    className?: string;
    testId?: string;
};

export default function CardContent({ hPadding, className, testId = testIds.card.content, ...props }: CardContentProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'px-6';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            data-slot="card-content"
            data-testid={testId}
            className={cn(baseClasses, hPadding && composeHorizontalPaddingClasses(hPadding), className)}
            {...props}
        />
    );
}
