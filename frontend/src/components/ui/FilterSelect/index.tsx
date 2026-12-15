'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Check, ChevronDown } from 'lucide-react';

import { cn } from '@/components/utils';

import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '../Command';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover';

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
    searchPlaceholder?: string;
    emptyLabel?: string;
    className?: string;
};

/** Compact searchable filter dropdown; shows "Label: Value" when active and offers an "All" reset option. */
export default function FilterSelect<T extends string>({
    label,
    value,
    options,
    onChange,
    allLabel = 'All',
    searchPlaceholder,
    emptyLabel = 'No results found.',
    className,
}: FilterSelectProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const [open, setOpen] = useState(false);
    const selected = options.find((option) => option.value === value);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Handlers
    // ----------------------------------------------------------------------------------------------------
    function handleSelect(next: T | null): void {
        onChange(next);
        setOpen(false);
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    role="combobox"
                    aria-expanded={open}
                    aria-label={label}
                    className={cn(
                        'border-input focus-visible:border-ring focus-visible:ring-ring/50 flex h-9 w-full items-center justify-between gap-2 rounded-md border bg-background px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
                        selected && 'border-primary/50 bg-primary/5 text-foreground',
                        className
                    )}
                >
                    {selected ? (
                        <span className="truncate">
                            <span className="text-muted-foreground">{label}: </span>
                            {selected.label}
                        </span>
                    ) : (
                        <span className="truncate text-muted-foreground">{label}</span>
                    )}
                    <ChevronDown className="size-4 shrink-0 opacity-50" />
                </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-(--radix-popover-trigger-width) min-w-48 p-0">
                <Command>
                    <CommandInput placeholder={searchPlaceholder ?? `Search ${label.toLowerCase()}...`} />
                    <CommandList>
                        <CommandEmpty>{emptyLabel}</CommandEmpty>
                        <CommandGroup>
                            <CommandItem value={allLabel} onSelect={() => handleSelect(null)}>
                                <Check className={cn('size-4', value === null ? 'opacity-100' : 'opacity-0')} />
                                <span className="truncate">{allLabel}</span>
                            </CommandItem>
                        </CommandGroup>
                        <CommandSeparator />
                        <CommandGroup>
                            {options.map((option) => (
                                <CommandItem
                                    key={option.value}
                                    value={option.label}
                                    onSelect={() => handleSelect(option.value)}
                                >
                                    <Check className={cn('size-4', value === option.value ? 'opacity-100' : 'opacity-0')} />
                                    <span className="truncate">{option.label}</span>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
