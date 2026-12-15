import type { JSX, ReactNode } from 'react';

import { cn } from '@/components/utils';

export type DescriptionListItem = {
    id: string;
    label: string;
    value: ReactNode;
    /** Long-form values (paragraphs, multi-line text) span the full row. */
    isFullWidth?: boolean;
};

export type DescriptionListProps = {
    items: DescriptionListItem[];
    columns?: 2 | 3;
    emptyValue?: ReactNode;
    className?: string;
};

const columnClasses = {
    2: { grid: 'sm:grid-cols-2', fullWidth: 'sm:col-span-2' },
    3: { grid: 'sm:grid-cols-2 2xl:grid-cols-3', fullWidth: 'sm:col-span-2 2xl:col-span-3' },
};

function isEmpty(value: ReactNode): boolean {
    return value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0);
}

export default function DescriptionList({ items, columns = 3, emptyValue = '—', className }: DescriptionListProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <dl className={cn('grid grid-cols-1 gap-x-6 gap-y-5', columnClasses[columns].grid, className)}>
            {items.map((item) => (
                <div key={item.id} className={cn('flex min-w-0 flex-col gap-1', item.isFullWidth && columnClasses[columns].fullWidth)}>
                    <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{item.label}</dt>
                    <dd className={cn('text-sm break-words', item.isFullWidth && 'whitespace-pre-line text-pretty')}>
                        {isEmpty(item.value) ? <span className="text-muted-foreground">{emptyValue}</span> : item.value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}
