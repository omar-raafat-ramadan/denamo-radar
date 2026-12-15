import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type TableCellProps = React.ComponentProps<'td'> & {
    isSticky?: boolean;
};

export default function TableCell({ className, isSticky, ...props }: TableCellProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'p-4 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]';

    const stickyClasses = isSticky
        ? 'sticky ltr:right-0 rtl:left-0 z-10 data-[state=selected]:bg-muted bg-background group-hover:bg-neutral-50 dark:group-hover:bg-neutral-900'
        : '';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <td data-slot="table-cell" data-testid={testIds.table.cell} className={cn(baseClasses, stickyClasses, className)} {...props} />;
}
