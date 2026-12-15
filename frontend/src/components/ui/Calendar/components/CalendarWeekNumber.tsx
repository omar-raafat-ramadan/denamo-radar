import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';

export type CalendarWeekNumberProps = React.ComponentProps<'td'>

export default function CalendarWeekNumber({ children, ...props }: CalendarWeekNumberProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClassName = 'flex size-(--cell-size) items-center justify-center text-center';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <td {...props}>
            <div
                data-testid={testIds.calendar.weekNumber}
                className={baseClassName}
            >
                {children}
            </div>
        </td>
    );
}
