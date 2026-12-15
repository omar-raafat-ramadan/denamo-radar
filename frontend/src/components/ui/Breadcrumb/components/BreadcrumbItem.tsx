import type { ComponentProps, JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type BreadcrumbItemProps = ComponentProps<'li'> & {
    className?: string;
};

export default function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'inline-flex items-center gap-1.5';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <li data-slot="breadcrumb-item" data-testid={testIds.breadcrumb.item} className={cn(baseClasses, className)} {...props} />;
}
