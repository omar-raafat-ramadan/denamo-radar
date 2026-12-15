import type { JSX } from 'react';

import Skeleton from '@/components/ui/Skeleton';

export default function RequestDetailsSkeleton(): JSX.Element {
    return (
        <div className="flex w-full min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8" aria-busy aria-label="Loading request">
            <div className="flex flex-col gap-3">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-8 w-2/3 max-w-xl" />
                <Skeleton className="h-5 w-64" />
            </div>
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:grid-cols-[minmax(0,1fr)_360px]">
                <div className="flex flex-col gap-6">
                    <Skeleton className="h-48 rounded-xl" />
                    <Skeleton className="h-72 rounded-xl" />
                </div>
                <div className="flex flex-col gap-4">
                    <Skeleton className="h-80 rounded-xl" />
                    <Skeleton className="h-32 rounded-xl" />
                </div>
            </div>
        </div>
    );
}
