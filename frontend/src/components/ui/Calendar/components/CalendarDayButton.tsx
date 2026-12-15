import { useEffect, useRef, type JSX } from 'react';

import type { DayButton } from 'react-day-picker';
import { getDefaultClassNames } from 'react-day-picker';

import { testIds } from '@/components/constants/testIds';
import { Button } from '@/components/ui/Button';
import { cn } from '@/components/utils';

export type CalendarDayButtonProps = React.ComponentProps<typeof DayButton> & {
    className?: string;
}

export default function CalendarDayButton({
    className,
    day,
    modifiers,
    ...props
}: CalendarDayButtonProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const defaultClassNames = getDefaultClassNames();
    const baseClassName = 'data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 dark:hover:text-accent-foreground flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] data-[range-end=true]:rounded-md data-[range-end=true]:rounded-r-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md data-[range-start=true]:rounded-l-md [&>span]:text-xs [&>span]:opacity-70';

    const ref = useRef<HTMLButtonElement>(null);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Effects
    // ----------------------------------------------------------------------------------------------------
    useEffect(() => {
        if (modifiers.focused) ref.current?.focus();
    }, [modifiers.focused]);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Button
            ref={ref}
            variant="ghost"
            size="icon"
            testId={testIds.calendar.dayButton}
            data-day={day.date.toLocaleDateString()}
            data-selected-single={
                modifiers.selected &&
                !modifiers.range_start &&
                !modifiers.range_end &&
                !modifiers.range_middle
            }
            data-range-start={modifiers.range_start}
            data-range-end={modifiers.range_end}
            data-range-middle={modifiers.range_middle}
            className={cn(
                baseClassName,
                defaultClassNames.day,
                className
            )}
            {...props}
        />
    );
}
