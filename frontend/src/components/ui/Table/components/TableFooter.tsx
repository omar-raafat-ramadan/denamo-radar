import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type TableFooterProps = React.ComponentProps<'tfoot'>;

export default function TableFooter({ className, ...props }: TableFooterProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'bg-muted/50 border-t border-muted font-medium [&>tr]:last:border-b-0';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <tfoot data-slot="table-footer" data-testid={testIds.table.footer} className={cn(baseClasses, className)} {...props} />;
}
