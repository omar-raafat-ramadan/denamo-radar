import type { JSX } from 'react';

import { cn } from '@/components/utils';

export default function PaginationContainer({ className, ...props }: React.ComponentProps<'nav'>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Variables
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = ' flex w-full justify-center';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <nav role="navigation" aria-label="pagination" data-slot="pagination" className={cn(baseClasses, className)} {...props} />;
}
