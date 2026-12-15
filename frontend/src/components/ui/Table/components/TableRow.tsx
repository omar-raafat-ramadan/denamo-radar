import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type TableRowProps = React.ComponentProps<'tr'>;

export default function TableRow({ className, ...props }: TableRowProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'group hover:bg-muted/50 data-[state=selected]:bg-muted border-b border-muted transition-colors';

    // ----------------------------------------------------------------------------------------------------
    return <tr data-slot="table-row" data-testid={testIds.table.row} className={cn(baseClasses, className)} {...props} />;
}
