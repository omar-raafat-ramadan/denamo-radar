import type { JSX } from 'react';

import { cn } from '@/components/utils';

export type EmptyRootProps = React.ComponentProps<'div'>;

export default function EmptyRoot({ className, ...props }: EmptyRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'flex min-w-0 flex-1 flex-col items-center justify-center gap-3 rounded-lg border-dashed p-6 text-center text-balance md:p-12';
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div data-slot="empty" className={cn(baseClasses, className)} {...props} />;
}
