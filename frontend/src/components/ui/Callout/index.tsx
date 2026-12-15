import type { JSX, ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';
import { Info } from 'lucide-react';

import { toneClasses } from '@/components/constants/toneClasses';
import type { Tone } from '@/components/types/Tone';
import { cn } from '@/components/utils';

export type CalloutProps = {
    title?: string;
    children?: ReactNode;
    tone?: Tone;
    icon?: LucideIcon;
    className?: string;
};

export default function Callout({ title, children, tone = 'blue', icon: Icon = Info, className }: CalloutProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div role="note" className={cn('flex gap-3 rounded-lg px-3.5 py-3 text-sm ring-1 ring-inset', toneClasses[tone].badge, className)}>
            <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
            <div className="flex min-w-0 flex-col gap-0.5">
                {title && <p className="font-medium">{title}</p>}
                {children && <div className="text-pretty opacity-90">{children}</div>}
            </div>
        </div>
    );
}
