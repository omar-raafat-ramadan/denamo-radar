import type { JSX, ReactNode } from 'react';

export function DetailItem({ label, children }: { label: string; children: ReactNode }): JSX.Element {
    return (
        <div className="flex flex-col gap-1">
            <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
            <dd className="text-sm">{children}</dd>
        </div>
    );
}

export function DetailText({ label, value }: { label: string; value: string }): JSX.Element {
    return (
        <div className="col-span-full flex flex-col gap-1">
            <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
            <dd className="text-sm whitespace-pre-wrap">{value}</dd>
        </div>
    );
}
