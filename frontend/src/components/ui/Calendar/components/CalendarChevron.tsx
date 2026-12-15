import type { JSX } from 'react';

import {
    ChevronDownIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
} from 'lucide-react';

import { cn } from '@/components/utils';

export type CalendarChevronProps = {
    className?: string
    orientation?: 'left' | 'right' | 'down' | 'up'
}

export default function CalendarChevron({ className, orientation, ...props }: CalendarChevronProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (orientation === 'left') {
        return (
            <ChevronLeftIcon className={cn('size-4', className)} {...props} />
        );
    }

    if (orientation === 'right') {
        return (
            <ChevronRightIcon className={cn('size-4', className)} {...props} />
        );
    }

    if (orientation === 'up') {
        return (
            <ChevronDownIcon className={cn('size-4', className)} {...props} />
        );
    }

    return (
        <ChevronDownIcon className={cn('size-4', className)} {...props} />
    );
}
