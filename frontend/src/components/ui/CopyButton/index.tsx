'use client';

import type { JSX, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';

import { cn } from '@/components/utils';

export type CopyButtonProps = {
    value: string;
    /** Visible content; defaults to the copied value. */
    children?: ReactNode;
    'aria-label'?: string;
    className?: string;
};

const copiedResetMs = 2000;

export default function CopyButton({ value, children, 'aria-label': ariaLabel, className }: CopyButtonProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const [isCopied, setIsCopied] = useState(false);
    const resetTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function copy(): void {
        navigator.clipboard.writeText(value).then(
            () => {
                setIsCopied(true);
                clearTimeout(resetTimeout.current);
                resetTimeout.current = setTimeout(() => setIsCopied(false), copiedResetMs);
            },
            () => toast.error('Couldn’t copy to clipboard')
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Side Effects
    // ----------------------------------------------------------------------------------------------------
    useEffect(() => () => clearTimeout(resetTimeout.current), []);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <button
            type="button"
            onClick={copy}
            aria-label={ariaLabel ?? `Copy ${value}`}
            className={cn(
                'group inline-flex items-center gap-2 rounded-lg border bg-muted/50 px-3 py-1.5 font-mono text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none',
                className
            )}
        >
            {children ?? value}
            {isCopied ? (
                <Check className="size-3.5 text-green-600 dark:text-green-400" aria-hidden />
            ) : (
                <Copy className="size-3.5 text-muted-foreground group-hover:text-foreground" aria-hidden />
            )}
            <span className="sr-only" aria-live="polite">
                {isCopied ? 'Copied' : ''}
            </span>
        </button>
    );
}
