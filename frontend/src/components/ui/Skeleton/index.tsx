import type { JSX } from 'react';

import { cn } from '@/components/utils';

export default function Skeleton({ className, ...props }: React.ComponentProps<'div'>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div data-slot="skeleton" className={cn('bg-accent animate-pulse rounded-md', className)} {...props} />;
}
