import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type TableBodyProps = React.ComponentProps<'tbody'>;

export default function TableBody({ className, ...props }: TableBodyProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = '[&_tr:last-child]:border-0';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <tbody data-slot="table-body" data-testid={testIds.table.body} className={cn(baseClasses, className)} {...props} />;
}
