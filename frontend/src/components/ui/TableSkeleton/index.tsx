import type { JSX } from 'react';

import { cn } from '@/components/utils';

import Skeleton from '../Skeleton';

export type TableSkeletonProps = {
    rows?: number;
    className?: string;
};

/** Responsive list/table placeholder: compact on mobile, wider columns from `md` up. */
export default function TableSkeleton({ rows = 6, className }: TableSkeletonProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div aria-busy="true" aria-label="Loading" className={cn('divide-y', className)}>
            {Array.from({ length: rows }, (_, index) => (
                <div key={index} className="flex items-center gap-4 p-4">
                    <Skeleton className="h-4 w-20 shrink-0" />
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <Skeleton className="h-4 w-3/5" />
                        <Skeleton className="h-3 w-2/5 md:hidden" />
                    </div>
                    <Skeleton className="hidden h-6 w-24 rounded-full md:block" />
                    <Skeleton className="hidden h-6 w-32 rounded-full md:block" />
                    <Skeleton className="hidden size-7 rounded-full lg:block" />
                    <Skeleton className="h-8 w-16 shrink-0" />
                </div>
            ))}
        </div>
    );
}
