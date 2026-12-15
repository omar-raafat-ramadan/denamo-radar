import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type CalendarRootProps = {
    className?: string
    rootRef?: React.Ref<HTMLDivElement>
}

export default function CalendarRoot({ className, rootRef, ...props }: CalendarRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            ref={rootRef}
            data-slot="calendar"
            data-testid={testIds.calendar.root}
            className={cn(className)}
            {...props}
        />
    );
}
