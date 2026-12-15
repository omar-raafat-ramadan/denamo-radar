import type { ComponentProps, JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type BreadcrumbListProps = ComponentProps<'ol'> & {
    className?: string;
};

export default function BreadcrumbList({ className, ...props }: BreadcrumbListProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <ol data-testid={testIds.breadcrumb.list} data-slot="breadcrumb-list" className={cn(baseClasses, className)} {...props} />;
}
