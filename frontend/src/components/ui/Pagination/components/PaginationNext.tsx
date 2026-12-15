import type { JSX } from 'react';

import { ChevronRightIcon } from 'lucide-react';

import { cn } from '@/components/utils';

import PaginationLink from './PaginationLink';

export default function PaginationNext({ className, ...props }: React.ComponentProps<typeof PaginationLink>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'gap-1 px-2.5 sm:pe-2.5';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <PaginationLink aria-label="Go to next page" className={cn(baseClasses, className)} {...props}>
            <span className="hidden sm:block">Next</span>
            <ChevronRightIcon className="rtl:rotate-180" />
        </PaginationLink>
    );
}
