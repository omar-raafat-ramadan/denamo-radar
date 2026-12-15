import type { JSX } from 'react';

import { cn } from '@/components/utils';

export default function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Variables
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex flex-row items-center gap-1';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <ul data-slot="pagination-content" className={cn(baseClasses, className)} {...props} />;
}
