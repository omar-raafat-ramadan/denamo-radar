import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type TableHeaderProps = React.ComponentProps<'thead'>;

export default function TableHeader({ className, ...props }: TableHeaderProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = '[&_tr]:border-b border-muted bg-neutral-50 dark:bg-neutral-900';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <thead data-slot="table-header" data-testid={testIds.table.header} className={cn(baseClasses, className)} {...props} />;
}
