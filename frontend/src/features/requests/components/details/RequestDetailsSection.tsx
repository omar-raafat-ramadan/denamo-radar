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
            <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <Icon className="size-4 text-muted-foreground" aria-hidden />
                    <h2 className="text-sm font-semibold">{title}</h2>
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}
