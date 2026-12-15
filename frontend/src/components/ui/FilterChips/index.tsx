import type { JSX } from 'react';

import { X } from 'lucide-react';

import { cn } from '@/components/utils';

import { Button } from '../Button';

export type FilterChip = {
    id: string;
    label: string;
};

export type FilterChipsProps = {
    chips: FilterChip[];
    onRemove: (id: string) => void;
    onClearAll?: () => void;
    className?: string;
};

export default function FilterChips({ chips, onRemove, onClearAll, className }: FilterChipsProps): JSX.Element | null {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (chips.length === 0) return null;

    return (
        <div className={cn('flex flex-wrap items-center gap-2', className)}>
            {chips.map((chip) => (
                <span key={chip.id} className="inline-flex items-center gap-1 rounded-full border bg-background py-0.5 ps-2.5 pe-1 text-xs font-medium">
                    {chip.label}
                    <button
                        type="button"
                        aria-label={`Remove ${chip.label}`}
                        onClick={() => onRemove(chip.id)}
                        className="flex size-4 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
                    >
                        <X className="size-3" />
                    </button>
                </span>
            ))}
            {onClearAll && (
                <Button variant="link" size="sm" className="h-auto px-1 text-xs" onClick={onClearAll}>
                    Clear all
                </Button>
            )}
        </div>
    );
}
