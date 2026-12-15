'use client';

import { type ChangeEvent, type ClipboardEvent, type JSX, type KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';

import dayjs from 'dayjs';
import 'dayjs/locale/ar';
import 'dayjs/locale/en';
import { CheckIcon, ClockIcon } from 'lucide-react';

import { testIds } from '@/components/constants/testIds';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/Command';
import { InputGroup, InputGroupButton, InputGroupInput } from '@/components/ui/InputGroup';
import { Popover, PopoverAnchor, PopoverContent } from '@/components/ui/Popover';
import SelectContent from '@/components/ui/Select/components/SelectContent';
import SelectItem from '@/components/ui/Select/components/SelectItem';
import SelectRoot from '@/components/ui/Select/components/SelectRoot';
import SelectTrigger from '@/components/ui/Select/components/SelectTrigger';
import SelectValue from '@/components/ui/Select/components/SelectValue';
import { cn } from '@/components/utils';

export type TimePickerProps = {
    value: Date;
    onChange: (time: Date) => void;
    placeholder?: string;
    disabled?: boolean;
    interval?: number;
    className?: string;
};

type TimeSlot = {
    label: string;
    hours: number;
    minutes: number;
};

type TimePeriod = 'AM' | 'PM';

const defaultIntervalMinutes = 15;

function formatTimeWithoutPeriod(date: Date): string {
    return dayjs(date).format('hh:mm');
}

function applyTimeToDate(baseDate: Date, hours: number, minutes: number): Date {
    return dayjs(baseDate).hour(hours).minute(minutes).second(0).millisecond(0).toDate();
}

function getPeriodFromDate(date: Date): TimePeriod {
    return dayjs(date).hour() >= 12 ? 'PM' : 'AM';
}

function to24HourHours(hours: number, period: TimePeriod): number {
    if (period === 'AM' && hours === 12) {
        return 0;
    }

    if (period === 'PM' && hours < 12) {
        return hours + 12;
    }

    return hours;
}

function parseTimeWithoutPeriod(input: string, currentDate: Date, period: TimePeriod): Date | null {
    const matched = input.trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!matched) {
        return null;
    }

    const parsedHours = Number.parseInt(matched[1], 10);
    const parsedMinutes = Number.parseInt(matched[2], 10);

    if (!Number.isFinite(parsedHours) || parsedHours < 1 || parsedHours > 12) {
        return null;
    }

    if (!Number.isFinite(parsedMinutes) || parsedMinutes < 0 || parsedMinutes > 59) {
        return null;
    }

    return applyTimeToDate(currentDate, to24HourHours(parsedHours, period), parsedMinutes);
}

function applyPeriodToDate(date: Date, period: TimePeriod): Date {
    const hours12 = Number.parseInt(dayjs(date).format('hh'), 10);
    const minutes = dayjs(date).minute();

    return applyTimeToDate(date, to24HourHours(hours12, period), minutes);
}

function sanitizeTimeInput(raw: string): string {
    const digitsAndColonOnly = raw.replace(/[^\d:]/g, '');
    const firstColonIndex = digitsAndColonOnly.indexOf(':');

    if (firstColonIndex === -1) {
        const digits = digitsAndColonOnly.slice(0, 4);
        if (digits.length <= 2) return digits;
        // Auto-insert the fixed colon when 3+ digits are present
        return `${digits.slice(0, 2)}:${digits.slice(2, 4)}`;
    }

    const hoursPart = digitsAndColonOnly.slice(0, firstColonIndex).replace(/:/g, '').slice(0, 2);
    const minutesPart = digitsAndColonOnly.slice(firstColonIndex + 1).replace(/:/g, '').slice(0, 2);

    return `${hoursPart}:${minutesPart}`;
}

function isAllowedTimeInputKey(key: string, hasModifier: boolean): boolean {
    if (hasModifier) {
        return true;
    }

    if (/^\d$/.test(key) || key === ':') {
        return true;
    }

    return ['Backspace', 'Delete', 'Tab', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(key);
}

function commitInputValue(nextValue: string, currentValue: Date, period: TimePeriod, onTimeChange: (time: Date) => void): void {
    const sanitizedValue = sanitizeTimeInput(nextValue);
    const parsedTime = parseTimeWithoutPeriod(sanitizedValue, currentValue, period);

    if (parsedTime) {
        onTimeChange(parsedTime);
    }
}

function normalizeIntervalMinutes(intervalMinutes: number): number {
    if (intervalMinutes > 0 && intervalMinutes <= 60 && 60 % intervalMinutes === 0) {
        return intervalMinutes;
    }

    return defaultIntervalMinutes;
}

function generateTimeSlotsForPeriod(period: TimePeriod, intervalMinutes: number): TimeSlot[] {
    const normalizedInterval = normalizeIntervalMinutes(intervalMinutes);
    const startHour = period === 'AM' ? 0 : 12;
    const endHour = period === 'AM' ? 11 : 23;
    const slots: TimeSlot[] = [];

    for (let hours = startHour; hours <= endHour; hours += 1) {
        for (let minutes = 0; minutes < 60; minutes += normalizedInterval) {
            slots.push({
                label: dayjs().hour(hours).minute(minutes).second(0).millisecond(0).format('hh:mm'),
                hours,
                minutes,
            });
        }
    }

    return slots;
}

function isSameTime(date: Date, hours: number, minutes: number): boolean {
    return dayjs(date).hour() === hours && dayjs(date).minute() === minutes;
}

function filterTimeSlots(itemValue: string, search: string): number {
    const normalizedSearch = search.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!normalizedSearch) {
        return 1;
    }

    const normalizedValue = itemValue.toLowerCase();
    if (normalizedValue.includes(normalizedSearch)) {
        return 1;
    }

    const compactValue = normalizedValue.replace(/:/g, '');
    const compactSearch = normalizedSearch.replace(/:/g, '');
    return compactValue.includes(compactSearch) ? 1 : 0;
}

export function TimeInput({
    value,
    onChange,
    placeholder,
    disabled = false,
    interval = defaultIntervalMinutes,
    className,
}: TimePickerProps): JSX.Element {
    const [open, setOpen] = useState(false);
    const [inputValue, setInputValue] = useState<string>(() => formatTimeWithoutPeriod(value));
    const listRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const period = getPeriodFromDate(value);
    const timeSlots = useMemo(() => generateTimeSlotsForPeriod(period, interval), [period, interval]);
    const resolvedPlaceholder = placeholder ?? 'hh:mm';
    const periodOptions: Array<{ id: TimePeriod; title: string }> = [
        { id: 'AM', title: 'AM' },
        { id: 'PM', title: 'PM' },
    ];

    useEffect(() => {
        setInputValue(formatTimeWithoutPeriod(value));
    }, [value]);

    useEffect(() => {
        if (!open || !listRef.current) {
            return;
        }

        requestAnimationFrame(() => {
            listRef.current?.querySelector('[data-selected-time="true"]')?.scrollIntoView({ block: 'nearest' });
        });
    }, [open, value, period]);

    useEffect(() => {
        if (disabled) {
            setOpen(false);
        }
    }, [disabled]);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function handleOpenChange(isOpen: boolean): void {
        if (disabled && isOpen) {
            return;
        }

        setOpen(isOpen);
    }

    function openPicker(): void {
        if (disabled) {
            return;
        }

        setOpen(true);
    }

    function handlePeriodChange(nextPeriod: string): void {
        if (nextPeriod !== 'AM' && nextPeriod !== 'PM') {
            return;
        }

        onChange(applyPeriodToDate(value, nextPeriod));
    }

    function handleInputChange(event: ChangeEvent<HTMLInputElement>): void {
        const rawValue = event.target.value;
        const cursorPos = event.target.selectionStart ?? rawValue.length;
        const sanitizedValue = sanitizeTimeInput(rawValue);
        setInputValue(sanitizedValue);
        commitInputValue(sanitizedValue, value, period, onChange);

        // If the colon was auto-inserted, advance the cursor past it
        if (sanitizedValue.length > rawValue.length) {
            const colonOffset = sanitizedValue.length - rawValue.length;
            requestAnimationFrame(() => inputRef.current?.setSelectionRange(cursorPos + colonOffset, cursorPos + colonOffset));
        }
    }

    function handleInputPaste(event: ClipboardEvent<HTMLInputElement>): void {
        event.preventDefault();

        const sanitizedValue = sanitizeTimeInput(event.clipboardData.getData('text'));
        setInputValue(sanitizedValue);
        commitInputValue(sanitizedValue, value, period, onChange);
    }

    function handleInputBlur(): void {
        const parsedTime = parseTimeWithoutPeriod(inputValue, value, period);
        if (parsedTime) {
            onChange(parsedTime);
            setInputValue(formatTimeWithoutPeriod(parsedTime));
            return;
        }

        setInputValue(formatTimeWithoutPeriod(value));
    }

    function handleSelect(hours: number, minutes: number): void {
        const nextTime = applyTimeToDate(value, hours, minutes);
        onChange(nextTime);
        setInputValue(formatTimeWithoutPeriod(nextTime));
        setOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
        if (disabled) {
            return;
        }

        if (!isAllowedTimeInputKey(event.key, event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            return;
        }

        const input = event.currentTarget;
        const cursor = input.selectionStart ?? 0;
        const selEnd = input.selectionEnd ?? cursor;
        const hasSelection = cursor !== selEnd;

        // Mask: protect the fixed colon at position 2 from deletion
        if (!hasSelection) {
            if (event.key === 'Backspace' && cursor === 3 && inputValue[2] === ':') {
                event.preventDefault();
                requestAnimationFrame(() => inputRef.current?.setSelectionRange(2, 2));
                return;
            }

            if (event.key === 'Delete' && cursor === 2 && inputValue[2] === ':') {
                event.preventDefault();
                requestAnimationFrame(() => inputRef.current?.setSelectionRange(3, 3));
                return;
            }
        }

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            openPicker();
        }
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverAnchor asChild>
                <div className={cn('w-fit shrink-0', className)} data-testid={testIds.timePicker.base}>
                    <InputGroup data-disabled={disabled} className="w-fit">
                        <InputGroupInput
                            ref={inputRef}
                            type="text"
                            inputMode="decimal"
                            pattern="[0-9:]*"
                            value={inputValue}
                            placeholder={resolvedPlaceholder}
                            disabled={disabled}
                            data-testid={testIds.timePicker.input}
                            className="w-18 flex-none"
                            onChange={handleInputChange}
                            onPaste={handleInputPaste}
                            onBlur={handleInputBlur}
                            onFocus={openPicker}
                            onKeyDown={handleKeyDown}
                        />
                        <SelectRoot value={period} disabled={disabled} onValueChange={handlePeriodChange}>
                            <SelectTrigger
                                size="sm"
                                className="h-9 w-17 min-w-17 shrink-0 rounded-none border-0 border-l border-input px-2 shadow-none focus-visible:ring-0 [&_svg]:size-3.5"
                                aria-label="Select time"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent align="end">
                                {periodOptions.map((option) => (
                                    <SelectItem key={option.id} value={option.id}>
                                        {option.title}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </SelectRoot>
                        <InputGroupButton
                            size="icon-xs"
                            disabled={disabled}
                            aria-label="Select time"
                            data-testid={testIds.timePicker.suffix}
                            onClick={openPicker}
                        >
                            <ClockIcon className="size-3.5 text-foreground" />
                        </InputGroupButton>
                    </InputGroup>
                </div>
            </PopoverAnchor>
            <PopoverContent
                className="w-auto p-0"
                align="end"
                alignOffset={-8}
                sideOffset={10}
                onWheel={(event) => {
                    const commandList = event.currentTarget.querySelector('[data-slot="command-list"]');
                    if (commandList && commandList.scrollHeight > commandList.clientHeight) {
                        event.stopPropagation();
                    }
                }}
            >
                <Command filter={filterTimeSlots}>
                    <CommandInput placeholder="Search time..." />
                    <CommandList
                        ref={listRef}
                        className="max-h-[250px] overflow-y-auto"
                        onWheel={(event) => event.stopPropagation()}
                    >
                        <CommandEmpty>No times found</CommandEmpty>
                        <CommandGroup>
                            {timeSlots.map((slot) => {
                                const isSelected = isSameTime(value, slot.hours, slot.minutes);

                                return (
                                    <CommandItem
                                        key={`${period}-${slot.hours}-${slot.minutes}`}
                                        value={slot.label}
                                        data-selected-time={isSelected ? 'true' : undefined}
                                        onSelect={() => handleSelect(slot.hours, slot.minutes)}
                                    >
                                        <CheckIcon className={cn('size-4', isSelected ? 'opacity-100' : 'opacity-0')} />
                                        {slot.label}
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
