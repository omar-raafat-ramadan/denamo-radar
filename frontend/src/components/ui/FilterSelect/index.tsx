import type { JSX } from 'react';

import { cn } from '@/components/utils';

import SelectContent from '../Select/components/SelectContent';
import SelectItem from '../Select/components/SelectItem';
import SelectRoot from '../Select/components/SelectRoot';
import SelectSeparator from '../Select/components/SelectSeparator';
import SelectTrigger from '../Select/components/SelectTrigger';
import SelectValue from '../Select/components/SelectValue';

const allValue = '__all__';

export type FilterSelectOption<T extends string> = {
    value: T;
    label: string;
};

export type FilterSelectProps<T extends string> = {
    label: string;
    value: T | null;
    options: FilterSelectOption<T>[];
    onChange: (value: T | null) => void;
    allLabel?: string;
    className?: string;
};

/** Compact filter dropdown; shows "Label: Value" when active and offers an "All" reset option. */
export default function FilterSelect<T extends string>({
    label,
    value,
    options,
    onChange,
    allLabel = 'All',
    className,
}: FilterSelectProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const selected = options.find((option) => option.value === value);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <SelectRoot value={value ?? allValue} onValueChange={(next) => onChange(next === allValue ? null : (next as T))}>
            <SelectTrigger
                aria-label={label}
                className={cn('w-full bg-background', selected && 'border-primary/50 bg-primary/5 text-foreground', className)}
            >
                <SelectValue>
                    {selected ? (
                        <span className="truncate">
                            <span className="text-muted-foreground">{label}: </span>
                            {selected.label}
                        </span>
                    ) : (
                        <span className="truncate text-muted-foreground">{label}</span>
                    )}
                </SelectValue>
            </SelectTrigger>
            <SelectContent>
                <SelectItem value={allValue}>{allLabel}</SelectItem>
                <SelectSeparator />
                {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                        {option.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </SelectRoot>
    );
}
