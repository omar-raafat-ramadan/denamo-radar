import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type TableRootProps = React.ComponentProps<'table'>;

export default function TableRoot({ className, ...props }: TableRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const containerClasses = 'relative w-full overflow-x-auto';
    const tableClasses = 'w-full caption-bottom text-sm';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div data-slot="table-container" data-testid={testIds.table.container} className={cn(containerClasses, className)}>
            <table data-slot="table" data-testid={testIds.table.root} className={cn(tableClasses, className)} {...props}>
                {props.children}
            </table>
        </div>
    );
}
