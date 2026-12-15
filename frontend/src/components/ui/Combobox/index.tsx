'use client';

import * as React from 'react';

import clsx from 'clsx';
import { CheckIcon, ChevronDownIcon, Loader2, X } from 'lucide-react';

import VStack from '@/components/layout/VStack';
import { Button } from '@/components/ui/Button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/Command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/Popover';
import Text from '@/components/ui/Text';

import { InputGroup, InputGroupAddon, InputGroupInput } from '../InputGroup';

type ComboboxProps<T> = {
    options: T[];
    value: T | null;
    idKey: keyof T;
    labelKey: keyof T;
    onChange: (value: T | null) => void;
    descriptionKey?: keyof T;
    modal?: boolean;
    label?: string;
    disabled?: boolean;
    ariaInvalid?: boolean;
    loading?: boolean;
    placeholder?: string;
    emptyMessage?: string;
    className?: string;
    isFormField?: boolean;
    onBlur?: () => void;
    hasSearch?: boolean;
    isRequired?: boolean;
    searchFunction?: (search: string) => void;
    clearable?: boolean;
    onScrollEnd?: () => void;
    loadingMore?: boolean;
    searching?: boolean;
    renderOption?: (option: T) => React.ReactNode;
};

export function Combobox<T>({
    options,
    value,
    label,
    idKey = 'id' as keyof T,
    labelKey = 'title' as keyof T,
    descriptionKey,
    disabled = false,
    loading = false,
    modal = true,
    placeholder,
    emptyMessage,
    onChange,
    className,
    isFormField = false,
    onBlur,
    hasSearch = true,
    ariaInvalid = false,
    isRequired = false,
    clearable = true,
    onScrollEnd,
    loadingMore = false,
    searching = false,
    searchFunction,
    renderOption,
}: ComboboxProps<T>): React.JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const [open, setOpen] = React.useState(false);
    const triggerPlaceholder = placeholder ?? 'Select an option';
    const selectedLabel = value ? String(value[labelKey]) : '';
    const isTriggerDisabled = disabled || loading;

    const triggerBaseClasses =
        'border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*=\'text-\'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-full items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4';

    function handleOpenChange(open: boolean): void {
        if (isTriggerDisabled) {
            setOpen(false);
            return;
        }
        if (onBlur && isFormField && !open) {
            onBlur();
        }
        setOpen(open);
    }

    function handleFilter(value: string, search: string): number {
        // Find the option - handle both string and number ID comparisons
        const option = options.find((opt) => {
            const optId = opt[idKey];
            // Convert both to string for comparison since CommandItem uses String(option[idKey])
            return String(optId) === value;
        });

        if (!option) return 0;

        const valueLabel = String(option[labelKey] ?? '').toLowerCase();
        const descriptionLabel = descriptionKey != null ? String(option[descriptionKey] ?? '').toLowerCase() : '';
        const searchKey = search.toLowerCase();

        if (valueLabel.includes(searchKey) || descriptionLabel.includes(searchKey)) return 1;
        return 0;
    }

    function handleClear(e: React.MouseEvent<HTMLButtonElement>): void {
        e.stopPropagation();
        onChange(null);
    }

    function handleSelect(option: T): void {
        onChange(option);
        handleOpenChange(false);
    }

    function handleListScroll(event: React.UIEvent<HTMLDivElement>): void {
        if (!onScrollEnd || loadingMore) return;

        const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
        if (scrollHeight - scrollTop - clientHeight < 48) {
            onScrollEnd();
        }
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Mini UI Components
    // ----------------------------------------------------------------------------------------------------

    function renderOptionContent(option: T): React.ReactNode {
        if (renderOption != null) {
            return <div className="min-w-0">{renderOption(option)}</div>;
        }

        if (descriptionKey != null) {
            return (
                <VStack gap={0.5}>
                    <Text>{String(option[labelKey])}</Text>
                    <Text color="muted-foreground" size="xs">
                        <span dir="ltr">{String(option[descriptionKey] ?? '')}</span>
                    </Text>
                </VStack>
            );
        }

        return String(option[labelKey]);
    }

    function renderTrigger(): React.JSX.Element {
        const showClearButton = clearable && Boolean(value);

        return (
            <InputGroup
                aria-invalid={ariaInvalid}
                data-disabled={isTriggerDisabled}
                className={clsx(triggerBaseClasses, className, isTriggerDisabled && 'pointer-events-none opacity-75')}
            >
                <InputGroupInput
                    className="px-0 truncate"
                    value={selectedLabel}
                    placeholder={triggerPlaceholder}
                    role="combobox"
                    aria-expanded={open}
                    aria-invalid={ariaInvalid}
                    aria-haspopup="listbox"
                    disabled={isTriggerDisabled}
                    readOnly
                />
                {loading && (
                    <InputGroupAddon className="gap-0.5">
                        <Loader2 className="size-4 animate-spin" />
                    </InputGroupAddon>
                )}
                <InputGroupAddon align="inline-end" className="gap-0.5">
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Clear selection"
                        aria-hidden={!showClearButton}
                        tabIndex={showClearButton ? 0 : -1}
                        className={clsx(!showClearButton && 'pointer-events-none opacity-0 hidden',)}
                        disabled={!showClearButton || isTriggerDisabled}
                        onClick={handleClear}
                    >
                        <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                    </Button>
                    <ChevronDownIcon className="size-4 opacity-50" />
                </InputGroupAddon>
            </InputGroup>
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div className="flex w-full flex-col gap-3">
            {label && (
                <Text className="px-1">
                    {label}
                    {isRequired && <span className="text-destructive"> *</span>}
                </Text>
            )}
            <Popover open={open} modal={modal} onOpenChange={handleOpenChange}>
                <PopoverTrigger disabled={isTriggerDisabled} asChild>{renderTrigger()}</PopoverTrigger>
                <PopoverContent className="w-(--radix-popover-trigger-width) max-h-[300px] p-0" align="start">
                    <Command shouldFilter={searchFunction == null} filter={searchFunction == null ? handleFilter : undefined}>
                        {hasSearch && (
                            <CommandInput placeholder={triggerPlaceholder} onValueChange={searchFunction} />
                        )}
                        <CommandList className="max-h-[250px] overflow-y-auto w-full" onScroll={handleListScroll}>
                            {searching ? (
                                <div className="flex items-center justify-center py-10">
                                    <Loader2 className="size-5 animate-spin text-muted-foreground" />
                                </div>
                            ) : (
                                <>
                                    <CommandEmpty>{emptyMessage ?? 'No options found'}</CommandEmpty>
                                    <CommandGroup>
                                        {options.map((option) => (
                                            <CommandItem
                                                key={String(option[idKey])}
                                                value={String(option[idKey])}
                                                onSelect={() => handleSelect(option)}
                                            >
                                                {renderOption == null && (
                                                    <CheckIcon className={clsx('mr-2 h-4 w-4', value === option ? 'opacity-100' : 'opacity-0')} />
                                                )}
                                                {renderOptionContent(option)}
                                                {renderOption != null && value === option && <CheckIcon className="ms-auto h-4 w-4" />}
                                            </CommandItem>
                                        ))}
                                    </CommandGroup>
                                    {loadingMore && (
                                        <div className="flex justify-center py-2">
                                            <Loader2 className="size-4 animate-spin text-muted-foreground" />
                                        </div>
                                    )}
                                </>
                            )}
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    );
}
