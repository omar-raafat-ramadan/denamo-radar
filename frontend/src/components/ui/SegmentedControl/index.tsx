import type { JSX } from 'react';

import { cn } from '@/components/utils';

export type SegmentedControlOption<T extends string> = {
    value: T;
    label: string;
};

export type SegmentedControlProps<T extends string> = {
    label: string;
    value: T;
    options: SegmentedControlOption<T>[];
    onChange: (value: T) => void;
    className?: string;
};

export default function SegmentedControl<T extends string>({ label, value, options, onChange, className }: SegmentedControlProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div role="radiogroup" aria-label={label} className={cn('inline-flex h-9 shrink-0 rounded-lg bg-muted p-1', className)}>
            {options.map((option) => {
                const isSelected = option.value === value;
                return (
                    <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => onChange(option.value)}
                        className={cn(
                            'flex-1 rounded-md px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:flex-none',
                            isSelected && 'bg-primary text-primary-foreground shadow-xs hover:text-primary-foreground'
                        )}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}
