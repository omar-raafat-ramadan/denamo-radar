import type { JSX, ReactNode } from 'react';

import type { Tone } from '@/components/types/Tone';
import { cn } from '@/components/utils';

import StatusBadge from '../StatusBadge';

export type LevelBadgeProps = {
    level: number;
    maxLevel?: number;
    tone?: Tone;
    children: ReactNode;
    className?: string;
};

/** Badge with signal-strength bars, e.g. for priority or impact. */
export default function LevelBadge({ level, maxLevel = 4, tone = 'neutral', children, className }: LevelBadgeProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <StatusBadge
            tone={tone}
            className={className}
            icon={
                <span className="flex items-end gap-px" aria-hidden>
                    {Array.from({ length: maxLevel }, (_, index) => index + 1).map((bar) => (
                        <span key={bar} className={cn('w-0.5 rounded-full bg-current', bar > level && 'opacity-25')} style={{ height: 3 + bar * 2 }} />
                    ))}
                </span>
            }
        >
            {children}
        </StatusBadge>
    );
}
