import type { JSX, ReactNode } from 'react';

import { cn } from '@/components/utils';

export type StateViewProps = {
    icon: ReactNode;
    title: string;
    description?: string;
    action?: ReactNode;
    variant?: 'default' | 'destructive';
    className?: string;
};

/** Centered icon + message block for empty, error or informational states. */
export default function StateView({ icon, title, description, action, variant = 'default', className }: StateViewProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            role={variant === 'destructive' ? 'alert' : 'status'}
            className={cn('flex flex-col items-center justify-center gap-4 px-6 py-16 text-center', className)}
        >
            <div
                className={cn(
                    'flex size-12 items-center justify-center rounded-full [&_svg]:size-6',
                    variant === 'destructive' ? 'bg-destructive/10 text-destructive' : 'bg-muted text-muted-foreground'
                )}
            >
                {icon}
            </div>
            <div className="flex max-w-sm flex-col gap-1">
                <h3 className="font-semibold">{title}</h3>
                {description && <p className="text-sm text-pretty text-muted-foreground">{description}</p>}
            </div>
            {action}
        </div>
    );
}
