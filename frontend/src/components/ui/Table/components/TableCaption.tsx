import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type TableCaptionProps = React.ComponentProps<'caption'>;

export default function TableCaption({ className, ...props }: TableCaptionProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'text-muted-foreground mt-4 text-sm';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <caption data-slot="table-caption" data-testid={testIds.table.caption} className={cn(baseClasses, className)} {...props} />;
}
