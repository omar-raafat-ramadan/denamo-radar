import type { JSX, ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';

import { toneClasses } from '@/components/constants/toneClasses';
import type { Tone } from '@/components/types/Tone';
import { cn } from '@/components/utils';

export type IconLabelProps = {
    icon: LucideIcon;
    tone?: Tone;
    children: ReactNode;
    className?: string;
};

export default function IconLabel({ icon: Icon, tone = 'neutral', children, className }: IconLabelProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <span className={cn('inline-flex items-center gap-2 whitespace-nowrap text-sm', className)}>
            <span className={cn('flex size-6 shrink-0 items-center justify-center rounded-md', toneClasses[tone].icon)}>
                <Icon className="size-3.5" />
            </span>
            {children}
        </span>
    );
}
