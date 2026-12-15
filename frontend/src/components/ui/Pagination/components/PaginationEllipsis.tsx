import type { JSX } from 'react';

import { MoreHorizontalIcon } from 'lucide-react';

import { cn } from '@/components/utils';

export default function PaginationEllipsis({ className, ...props }: React.ComponentProps<'span'>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex size-9 items-center justify-center';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <span data-slot="pagination-ellipsis" className={cn(baseClasses, className)} aria-hidden {...props}>
            <MoreHorizontalIcon className="size-4" />
            <span className="sr-only">More pages</span>
        </span>
    );
}
