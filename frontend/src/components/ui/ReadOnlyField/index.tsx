import type { JSX, ReactNode } from 'react';
import { useId } from 'react';

import { Lock } from 'lucide-react';

import { cn } from '@/components/utils';

import Label from '../Label';

export type ReadOnlyFieldProps = {
    label: string;
    value: ReactNode;
    hint?: string;
    className?: string;
};

/** Displays an auto-filled value styled like a locked input. */
export default function ReadOnlyField({ label, value, hint = 'Auto-filled', className }: ReadOnlyFieldProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const id = useId();

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div className={cn('flex min-w-0 flex-col gap-3', className)}>
            <Label htmlFor={id} className="justify-between">
                {label}
                <span className="text-xs font-normal text-muted-foreground">{hint}</span>
            </Label>
            <div
                id={id}
                role="textbox"
                aria-readonly="true"
                className="flex h-9 min-w-0 items-center gap-2 rounded-md border border-dashed bg-muted/50 px-3 text-sm text-muted-foreground"
            >
                <Lock className="size-3.5 shrink-0" aria-hidden />
                <span className="truncate">{value}</span>
            </div>
        </div>
    );
}
