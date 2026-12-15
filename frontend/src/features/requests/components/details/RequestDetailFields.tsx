import type { JSX, ReactNode } from 'react';

export function DetailItem({ label, children }: { label: string; children: ReactNode }): JSX.Element {
    return (
        <div className="flex flex-col gap-1.5 rounded-lg border border-border/50 bg-muted/20 px-3.5 py-2.5">
            <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
            <dd className="text-sm font-medium text-foreground">{children}</dd>
        </div>
    );
}

export function DetailText({ label, value }: { label: string; value: string }): JSX.Element {
    return (
        <div className="col-span-full flex flex-col gap-1.5 rounded-lg border border-border/50 bg-muted/20 px-4 py-3">
            <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
            <dd className="text-sm leading-relaxed whitespace-pre-wrap text-foreground">{value}</dd>
        </div>
    );
}
