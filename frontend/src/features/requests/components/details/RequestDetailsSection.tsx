import type { JSX, ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';

import { cn } from '@/components/utils';

type RequestDetailsSectionProps = {
    title: string;
    icon: LucideIcon;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
};

export default function RequestDetailsSection({ title, icon: Icon, action, children, className }: RequestDetailsSectionProps): JSX.Element {
    return (
        <section className={cn('rounded-xl border bg-card p-5 shadow-xs sm:p-6', className)}>
            <div className="mb-5 flex items-center justify-between gap-3 border-b pb-3.5">
                <div className="flex items-center gap-2.5">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted/70 text-muted-foreground">
                        <Icon className="size-4" aria-hidden />
                    </span>
                    <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}
