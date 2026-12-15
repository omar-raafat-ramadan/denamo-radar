import type { JSX, ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';

import { toneClasses } from '@/components/constants/toneClasses';
import type { Tone } from '@/components/types/Tone';
import { cn } from '@/components/utils';

export type FormSectionProps = {
    title: string;
    description?: string;
    icon?: LucideIcon;
    tone?: Tone;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
};

export default function FormSection({ title, description, icon: Icon, tone = 'blue', action, children, className }: FormSectionProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <section className={cn('min-w-0 rounded-xl border bg-card shadow-xs', className)}>
            <header className="flex items-start gap-3 border-b px-4 py-4 sm:px-6">
                {Icon && (
                    <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-lg', toneClasses[tone].icon)}>
                        <Icon className="size-4.5" />
                    </span>
                )}
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <h2 className="font-semibold">{title}</h2>
                    {description && <p className="text-sm text-pretty text-muted-foreground">{description}</p>}
                </div>
                {action}
            </header>
            <div className="flex flex-col gap-5 px-4 py-5 sm:px-6 sm:py-6">{children}</div>
        </section>
    );
}
