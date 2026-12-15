import type { JSX, ReactNode } from 'react';

import { cn } from '@/components/utils';

export type TimelineCardListProps = {
    children: ReactNode;
    className?: string;
};

export function TimelineCardList({ children, className }: TimelineCardListProps): JSX.Element {
    return <ul className={cn('list-none space-y-4', className)}>{children}</ul>;
}

export type TimelineCardItemProps = {
    icon: ReactNode;
    title: ReactNode;
    articleClassName?: string;
    className?: string;
    description?: ReactNode;
    iconContainerClassName?: string;
    meta?: ReactNode;
};

export function TimelineCardItem({
    icon,
    iconContainerClassName,
    title,
    meta,
    description,
    className,
    articleClassName,
}: TimelineCardItemProps): JSX.Element {
    return (
        <li className={className}>
            <article className={cn('rounded-lg border border-border/80 bg-muted/30 p-4', articleClassName)}>
                <span className="flex items-start gap-3">
                    <span
                        className={cn(
                            'mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-card',
                            iconContainerClassName
                        )}
                    >
                        {icon}
                    </span>
                    <span className="min-w-0 flex-1 space-y-1">
                        {title}
                        {meta}
                        {description}
                    </span>
                </span>
            </article>
        </li>
    );
}
