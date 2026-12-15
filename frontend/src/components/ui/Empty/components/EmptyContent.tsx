import type { JSX } from 'react';

import { cn } from '@/components/utils';

export type EmptyContentProps = React.ComponentProps<'div'>;

export default function EmptyContent({ className, ...props }: EmptyContentProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance';
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div data-slot="empty-content" className={cn(baseClasses, className)} {...props} />;
}
