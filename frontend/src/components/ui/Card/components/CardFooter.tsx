import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type CardFooterProps = React.ComponentProps<'div'> & {
    className?: string;
    testId?: string;
};

export default function CardFooter({ className, testId = testIds.card.footer, ...props }: CardFooterProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex items-center px-6 [.border-t]:pt-6';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div data-slot="card-footer" data-testid={testId} className={cn(baseClasses, className)} {...props} />;
}
