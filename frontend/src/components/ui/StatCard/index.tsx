import type { JSX, ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';

import { toneClasses } from '@/components/constants/toneClasses';
import type { Tone } from '@/components/types/Tone';
import { cn } from '@/components/utils';

import Skeleton from '../Skeleton';

export type StatCardProps = {
    label: string;
    value: number | string | undefined;
    icon: LucideIcon;
    tone?: Tone;
    hint?: ReactNode;
    meta?: ReactNode;
    isActive?: boolean;
    onClick?: () => void;
    className?: string;
};

export default function StatCard({
    label,
    value,
    icon: Icon,
    tone = 'blue',
    hint,
    meta,
    isActive = false,
    onClick,
    className,
}: StatCardProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const isInteractive = Boolean(onClick);
    const Comp = isInteractive ? 'button' : 'div';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Comp
            data-slot="stat-card"
            {...(isInteractive && { type: 'button' as const, 'aria-pressed': isActive, onClick })}
            className={cn(
                'group relative flex min-w-0 flex-col gap-3 overflow-hidden rounded-xl border bg-card p-4 text-start shadow-xs transition-all outline-none sm:p-5',
                isInteractive && 'hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50',
                isActive && 'border-primary/60 ring-1 ring-primary/40',
                className
            )}
        >
            <div className="flex items-start justify-between gap-2">
                <span className="truncate text-sm font-medium text-muted-foreground">{label}</span>
                <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-lg', toneClasses[tone].icon)}>
                    <Icon className="size-4" />
                </span>
            </div>
            <div className="flex items-end justify-between gap-2">
                {value === undefined ? (
                    <Skeleton className="h-9 w-14" />
                ) : (
                    <span className="text-3xl font-semibold tabular-nums tracking-tight">{value}</span>
                )}
                {meta && <span className="pb-1 text-xs text-muted-foreground tabular-nums">{meta}</span>}
            </div>
            {hint && <span className="hidden truncate text-xs text-muted-foreground sm:block">{hint}</span>}
            {isInteractive && (
                <span
                    className={cn(
                        'absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform group-hover:scale-x-100',
                        toneClasses[tone].dot,
                        isActive && 'scale-x-100'
                    )}
                    aria-hidden
                />
            )}
        </Comp>
    );
}
