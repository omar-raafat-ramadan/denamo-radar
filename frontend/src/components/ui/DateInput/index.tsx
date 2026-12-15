'use client';
import type { JSX } from 'react';
import * as React from 'react';

import dayjs from 'dayjs';
import 'dayjs/locale/en';
import { CalendarIcon } from 'lucide-react';

import HStack from '@/components/layout/HStack';
import Calendar from '@/components/ui/Calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/Popover';
import Text from '@/components/ui/Text';
import { cn } from '@/components/utils';

import { InputGroup, InputGroupAddon, InputGroupInput } from '../InputGroup';
import { TimeInput } from '../TimeInput';

type DateInputProps = {
    date: Date | undefined;
    onChange: (value?: Date | null) => void;
    onBlur?: () => void;
    disabled?: boolean;
    label?: string;
    placeholder?: string;
    isRequired?: boolean;
    ariaInvalid?: boolean;
    showTime?: boolean;
    timeInterval?: number;
    timePlaceholder?: string;
    minDate?: Date;
    maxDate?: Date;
    isFormField?: boolean;
    textInputClassName?: string;
};
export function DateInput({
    label,
    placeholder,
    date,
    onChange,
    onBlur,
    isRequired,
    disabled,
    ariaInvalid,
    showTime,
    timePlaceholder,
    timeInterval,
    minDate,
    maxDate,
    isFormField = false,
    textInputClassName,
}: DateInputProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: State
    // ----------------------------------------------------------------------------------------------------
    const [open, setOpen] = React.useState(false);
    const [month, setMonth] = React.useState<Date | undefined>(date);
    const [selectedTime, setSelectedTime] = React.useState<Date | undefined>(date ? new Date(date) : undefined);

    React.useEffect(() => {
        setSelectedTime(date ? new Date(date) : undefined);
    }, [date?.getTime()]);

    React.useEffect(() => {
        if (disabled) {
            setOpen(false);
        }
    }, [disabled]);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function handleOpenChange(isOpen: boolean): void {
        if (disabled) {
            setOpen(false);
            return;
        }
        if (onBlur && isFormField && !isOpen) {
            onBlur();
        }
        setOpen(isOpen);
    }

    function getDateDisplayValue(date: Date | undefined): string {
        if (!date) {
            return '';
        }
        return dayjs(date).locale('en').format('DD MMM YYYY');
    }

    function buildDateWithTime(baseDate: Date, hours: number, minutes: number): Date {
        return dayjs(baseDate).hour(hours).minute(minutes).second(0).millisecond(0).toDate();
    }

    const calendarDisabled = React.useMemo(() => {
        if (minDate && maxDate) {
            return {
                before: dayjs(minDate).startOf('day').toDate(),
                after: dayjs(maxDate).endOf('day').toDate(),
            } as const;
        }
        if (minDate) {
            return { before: dayjs(minDate).startOf('day').toDate() } as const;
        }
        if (maxDate) {
            return { after: dayjs(maxDate).endOf('day').toDate() } as const;
        }
        return undefined;
    }, [minDate, maxDate]);

    const calendarEndMonth = maxDate ? dayjs(maxDate).toDate() : undefined;
    const calendarStartMonth = minDate ? dayjs(minDate).toDate() : undefined;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div className="flex flex-col gap-3 w-full">
            {label && (
                <Text className="px-1">
                    {label}
                    {isRequired && <span className="text-destructive"> *</span>}
                </Text>
            )}
            <HStack gap={2} width="full" alignItems="start">

                <Popover open={disabled ? false : open} onOpenChange={handleOpenChange}>
                    <PopoverTrigger asChild>
                        <InputGroup data-disabled={disabled} className={cn('w-full', disabled && 'pointer-events-none')}>
                            <InputGroupAddon align="inline-end">
                                <CalendarIcon className="size-3.5 text-foreground" />
                            </InputGroupAddon>
                            <InputGroupInput
                                inputMode="numeric"
                                placeholder={placeholder}
                                aria-invalid={ariaInvalid}
                                disabled={disabled}
                                className={cn('w-full', textInputClassName)}
                                value={getDateDisplayValue(date)}
                                readOnly
                                onBlur={onBlur}
                                onKeyDown={(e) => {
                                    // if (e.key === 'ArrowDown') {
                                    e.preventDefault();
                                    // }
                                }}
                            />
                        </InputGroup>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto overflow-hidden p-0 min-h-76!" align="end" alignOffset={-8} sideOffset={10}>
                        <Calendar
                            mode="single"
                            selected={date}
                            captionLayout="dropdown"
                            month={month}
                            startMonth={calendarStartMonth}
                            endMonth={calendarEndMonth}
                            disabled={calendarDisabled}
                            onMonthChange={setMonth}
                            onSelect={(selectedDate) => {
                                if (!selectedDate) {
                                    onChange(null);
                                    handleOpenChange(false);
                                    return;
                                }

                                const nextDate =
                                    showTime
                                        ? buildDateWithTime(
                                            selectedDate,
                                            dayjs(selectedTime ?? date ?? new Date()).hour(),
                                            dayjs(selectedTime ?? date ?? new Date()).minute()
                                        )
                                        : selectedDate;

                                if (showTime) {
                                    setSelectedTime(nextDate);
                                }
                                onChange(nextDate);
                                setOpen(false);
                            }}
                        />
                    </PopoverContent>
                </Popover>
                {showTime && (
                    <TimeInput
                        value={selectedTime ?? dayjs().hour(0).minute(0).second(0).millisecond(0).toDate()}
                        placeholder={timePlaceholder}
                        interval={timeInterval ?? 15}
                        disabled={disabled ?? !date}
                        onChange={(time: Date) => {
                            setSelectedTime(time);
                            if (!date) {
                                return;
                            }
                            const newDate = buildDateWithTime(date, dayjs(time).hour(), dayjs(time).minute());
                            onChange(newDate);
                        }}
                    />
                )}
            </HStack>
        </div>
    );
}
