'use client';
import type { JSX } from 'react';
import { useId, useState } from 'react';

import clsx from 'clsx';
import { CheckIcon, ChevronsUpDownIcon, Loader2, X } from 'lucide-react';

import HStack from '@/components/layout/HStack';
import VStack from '@/components/layout/VStack';
import type { Option } from '@/components/types/Option';
import { Button } from '@/components/ui/Button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/Command';
import Label from '@/components/ui/Label';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/Popover';
import Text from '@/components/ui/Text';
import { cn } from '@/components/utils';

export type MultiSelectProps = {
    items: Option[];
    value: Array<string | number>;
    onChange: (values: Array<string | number>) => void;
    label?: string;
    placeholder?: string;
    truncateCount?: number;
    triggerClassName?: string;
    isDisabled?: boolean;
    loading?: boolean;
    searchPlaceholder?: string;
    emptyMessage?: string;
    className?: string;
    ariaInvalid?: boolean;
    isRequired?: boolean;
};
export default function MultiSelect({
    items,
    value,
    onChange,
    label,
    placeholder = 'Select items',
    truncateCount = 3,
    triggerClassName,
    isDisabled,
    loading = false,
    searchPlaceholder,
    emptyMessage,
    className,
    ariaInvalid,
    isRequired,
}: MultiSelectProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: State & Derived
    // ----------------------------------------------------------------------------------------------------
    const [open, setOpen] = useState(false);
    const selectedValues = value.map(String);
    const selectedSet = new Set(selectedValues);
    const isTriggerDisabled = Boolean(isDisabled) || loading;
    const listboxId = useId();
    // ----------------------------------------------------------------------------------------------------
    // MARK: Handlers
    // ----------------------------------------------------------------------------------------------------
    function getTriggerText(): string {
        if (loading) return 'Loading...';
        if (value.length === 0) return placeholder;
        if (value.length <= truncateCount)
            return selectedValues.map((item) => items.find((indexItem) => indexItem.id.toString() === item)?.title ?? '').join(', ');
        return `${value.length} Selected`;
    }
    function getSelectedValue(selectedValue: string): string | number {
        const matchingItem = items.find((item) => item.id.toString() === selectedValue);
        if (matchingItem && typeof matchingItem.id !== 'boolean') return matchingItem.id;

        return value.find((item) => item.toString() === selectedValue) ?? selectedValue;
    }
    function toggleItem(item: string): void {
        const next = new Set(selectedValues);
        if (next.has(item)) {
            next.delete(item);
        } else {
            next.add(item);
        }
        onChange(Array.from(next).map(getSelectedValue));
    }
    function clearAll(): void {
        onChange([]);
    }
    function handleFilter(value: string, search: string): number {
        // Find the item by ID
        const item = items.find((item) => item.id.toString() === value);
        
        if (!item) return 0;
        
        // Search against the title
        const itemTitle = String(item.title).toLowerCase();
        const searchKey = search.toLowerCase();
        
        if (itemTitle.includes(searchKey)) return 1;
        return 0;
    }
    function renderTrigger(): JSX.Element {
        // A div (not a button) so the clear button can sit inside without nesting interactive elements.
        return (
            <div
                role="combobox"
                tabIndex={isTriggerDisabled ? -1 : 0}
                aria-expanded={open}
                aria-controls={listboxId}
                aria-invalid={ariaInvalid}
                aria-disabled={isTriggerDisabled || undefined}
                data-disabled={isTriggerDisabled || undefined}
                onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        event.currentTarget.click();
                    }
                }}
                className={clsx(
                    buttonVariants({ variant: 'outline' }),
                    'justify-between !px-4 w-full aria-invalid:border-destructive',
                    isTriggerDisabled && 'pointer-events-none opacity-50',
                    triggerClassName
                )}
            >
                <>
                    <HStack justify="start" gap={2} className="truncate">
                        {loading && <Loader2 className="size-4 shrink-0 animate-spin" />}
                        <Text className={cn('truncate', (value.length === 0 || loading) && 'text-muted-foreground')}>{getTriggerText()}</Text>
                    </HStack>
                    <HStack justify="end" gap={2}>
                        {!loading && value.length > 0 && (
                            <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Clear selection"
                                disabled={isTriggerDisabled}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    clearAll();
                                }}
                            >
                                <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                            </Button>
                        )}
                        <ChevronsUpDownIcon className="h-4 w-4 shrink-0 opacity-50" />
                    </HStack>
                </>
            </div>
        );
    }
    // ----------------------------------------------------------------------------------------------------
    // MARK: UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <VStack gap={3} className={cn('w-full', className)}>
            {label && (
                <Label>
                    <span>
                        {label}
                        {isRequired && <span className="text-destructive ml-1">*</span>}
                    </span>
                </Label>
            )}
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>{renderTrigger()}</PopoverTrigger>
                <PopoverContent
                    id={listboxId}
                    className="w-[var(--radix-popover-trigger-width)] max-h-[300px] p-0"
                    align="start"
                    onWheel={(e) => {
                        const target = e.currentTarget;
                        const commandList = target.querySelector('[data-slot="command-list"]') as HTMLElement;
                        if (commandList.scrollHeight > commandList.clientHeight) {
                            e.stopPropagation();
                        }
                    }}
                >
                    <Command filter={handleFilter}>
                        <CommandInput placeholder={searchPlaceholder ?? 'Search...'} />
                        <CommandList className="max-h-[250px] overflow-y-auto" onWheel={(e) => e.stopPropagation()}>
                            <CommandEmpty>{emptyMessage ?? 'No options found'}</CommandEmpty>
                            <CommandGroup>
                                {items.map((item) => {
                                    const isSelected = selectedSet.has(item.id.toString());
                                    const isDisabled = item.disabled ?? false;
                                    return (
                                        <CommandItem
                                            key={item.id.toString()}
                                            value={item.id.toString()}
                                            disabled={isDisabled}
                                            onSelect={() => {
                                                if (!isDisabled) {
                                                    toggleItem(item.id.toString());
                                                }
                                            }}
                                        >
                                            <CheckIcon className={clsx('mr-2 h-4 w-4', isSelected ? 'opacity-100' : 'opacity-0')} />
                                            {item.title}
                                        </CommandItem>
                                    );
                                })}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </VStack>
    );
}
