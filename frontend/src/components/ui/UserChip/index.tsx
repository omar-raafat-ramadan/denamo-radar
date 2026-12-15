import type { JSX, ReactNode } from 'react';

import { cn } from '@/components/utils';

export type UserChipProps = {
    name: string;
    suffix?: ReactNode;
    className?: string;
};

function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
}

export default function UserChip({ name, suffix, className }: UserChipProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <span className={cn('inline-flex min-w-0 items-center gap-2 whitespace-nowrap text-sm', className)}>
            <span
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary"
                aria-hidden
            >
                {getInitials(name)}
            </span>
            <span className="truncate">
                {name}
                {suffix && <span className="text-muted-foreground"> {suffix}</span>}
            </span>
        </span>
    );
}
