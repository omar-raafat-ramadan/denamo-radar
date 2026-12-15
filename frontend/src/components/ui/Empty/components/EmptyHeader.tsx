import type { JSX } from 'react';

import { cn } from '@/components/utils';

export type EmptyHeaderProps = React.ComponentProps<'div'>;

export default function EmptyHeader({ className, ...props }: EmptyHeaderProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex max-w-sm flex-col items-center gap-2 text-center';
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div data-slot="empty-header" className={cn(baseClasses, className)} {...props} />;
}
