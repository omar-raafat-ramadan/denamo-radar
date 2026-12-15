import type { JSX } from 'react';

import { cn } from '@/components/utils';

export type EmptyTitleProps = React.ComponentProps<'div'>;

export default function EmptyTitle({ className, ...props }: EmptyTitleProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'text-lg font-medium tracking-tight';
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div data-slot="empty-title" className={cn(baseClasses, className)} {...props} />;
}
