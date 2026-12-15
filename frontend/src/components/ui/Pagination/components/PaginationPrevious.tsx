import type { JSX } from 'react';

import { ChevronLeftIcon } from 'lucide-react';

import { cn } from '@/components/utils';

import PaginationLink from './PaginationLink';

export default function PaginationPrevious({ className, ...props }: React.ComponentProps<typeof PaginationLink>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <PaginationLink aria-label="Go to previous page" className={cn('gap-1 px-2.5 sm:ps-2.5', className)} {...props}>
            <ChevronLeftIcon className="rtl:rotate-180" />
            <span className="hidden sm:block">Previous</span>
        </PaginationLink>
    );
}
