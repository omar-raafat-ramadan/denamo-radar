import type { JSX, ReactNode } from 'react';

import { toneClasses } from '@/components/constants/toneClasses';
import type { Tone } from '@/components/types/Tone';
import { cn } from '@/components/utils';

export type StatusBadgeProps = {
    tone?: Tone;
    children: ReactNode;
    hasDot?: boolean;
    icon?: ReactNode;
    className?: string;
};

export default function StatusBadge({ tone = 'neutral', children, hasDot = true, icon, className }: StatusBadgeProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <span
            data-slot="status-badge"
            className={cn(
                'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
                toneClasses[tone].badge,
                className
            )}
        >
            {icon ?? (hasDot && <span className={cn('size-1.5 rounded-full', toneClasses[tone].dot)} aria-hidden />)}
            {children}
        </span>
    );
}
