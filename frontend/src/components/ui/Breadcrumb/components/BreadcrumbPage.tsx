import type { ComponentProps, JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type BreadcrumbPageProps = ComponentProps<'span'> & {
    className?: string;
};

export default function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'text-foreground font-normal';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <span
            data-slot="breadcrumb-page"
            data-testid={testIds.breadcrumb.page}
            role="link"
            aria-disabled="true"
            aria-current="page"
            className={cn(baseClasses, className)}
            {...props}
        />
    );
}
