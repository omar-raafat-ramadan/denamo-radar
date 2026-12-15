import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type CardActionProps = React.ComponentProps<'div'> & {
    className?: string;
    testId?: string;
};

export default function CardAction({ className, testId = testIds.card.action, ...props }: CardActionProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'col-start-2 row-span-2 row-start-1 self-start justify-self-end';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div data-slot="card-action" data-testid={testId} className={cn(baseClasses, className)} {...props} />;
}
