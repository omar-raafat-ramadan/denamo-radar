import type { JSX } from 'react';

import dayjs from 'dayjs';
import { CalendarDays, X } from 'lucide-react';

import { cn } from '@/components/utils';

import { Button } from '../Button';
import Calendar from '../Calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover';

export type DateRangeValue = {
    from?: Date;
    to?: Date;
};

export type DateRangePickerProps = {
    label: string;
    value: DateRangeValue | null;
    onChange: (value: DateRangeValue | null) => void;
    maxDate?: Date;
    className?: string;
};

export function formatDateRange({ from, to }: DateRangeValue): string {
    if (from && to) return `${dayjs(from).format('D MMM')} – ${dayjs(to).format('D MMM YYYY')}`;
    if (from) return `From ${dayjs(from).format('D MMM YYYY')}`;
    if (to) return `Until ${dayjs(to).format('D MMM YYYY')}`;
    return '';
}

export default function DateRangePicker({ label, value, onChange, maxDate, className }: DateRangePickerProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const hasValue = Boolean(value?.from || value?.to);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Popover>
            <div className={cn('relative w-full', className)}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        className={cn(
                            'w-full justify-start bg-background font-normal',
                            hasValue ? 'border-primary/50 bg-primary/5 pe-8' : 'text-muted-foreground'
                        )}
                    >
                        <CalendarDays className="text-muted-foreground" />
                        <span className="truncate">{hasValue && value ? formatDateRange(value) : label}</span>
                    </Button>
                </PopoverTrigger>
                {hasValue && (
                    <button
                        type="button"
                        aria-label={`Clear ${label.toLowerCase()}`}
                        onClick={() => onChange(null)}
                        className="absolute end-2 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:bg-accent hover:text-foreground"
                    >
                        <X className="size-3.5" />
                    </button>
                )}
            </div>
            <PopoverContent align="end" className="w-auto p-0">
                <Calendar
                    mode="range"
                    numberOfMonths={2}
                    selected={value?.from ? { from: value.from, to: value.to } : undefined}
                    defaultMonth={value?.from ?? dayjs().subtract(1, 'month').toDate()}
                    onSelect={(range) => onChange(range?.from || range?.to ? { from: range.from, to: range.to } : null)}
                    disabled={maxDate ? { after: maxDate } : undefined}
                />
            </PopoverContent>
        </Popover>
    );
}
