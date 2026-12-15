import type { JSX, ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';

type PageHeaderProps = {
    icon: LucideIcon;
    title: string;
    description: string;
    /** Primary action, shown on the right (e.g. an "Add" button). */
    action?: ReactNode;
};

export default function PageHeader({ icon: Icon, title, description, action }: PageHeaderProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <header className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-6" />
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
                    <p className="text-sm text-pretty text-muted-foreground">{description}</p>
                </div>
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </header>
    );
}
