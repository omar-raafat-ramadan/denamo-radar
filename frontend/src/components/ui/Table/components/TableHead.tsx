import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { composeFontAlignmentClasses } from '@/components/functions/composeFontAlignmentClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { FontAlignment } from '@/components/types/FontAlignment';
import { cn } from '@/components/utils';

export type TableHeadProps = React.ComponentProps<'th'> & {
    alignment?: Adaptive<FontAlignment>;
    className?: string;
    isSticky?: boolean;
};

export default function TableHead({ className, alignment, isSticky, ...props }: TableHeadProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = cn('text-muted-foreground h-10 px-4 py-4 align-middle font-medium text-sm whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]');

    const stickyClasses = isSticky ? 'sticky ltr:right-0 rtl:left-0 z-30 bg-neutral-50 dark:bg-neutral-900' : '';

    return (
        <th
            data-slot="table-head"
            data-testid={testIds.table.head}
            className={cn(baseClasses, (alignment && composeFontAlignmentClasses(alignment)) ?? 'text-start', stickyClasses, className)}
            {...props}
        />
    );
}
