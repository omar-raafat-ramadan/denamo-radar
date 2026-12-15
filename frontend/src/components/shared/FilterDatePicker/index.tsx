import type { JSX } from 'react';

import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { X } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { DateInput } from '@/components/ui/DateInput';

dayjs.extend(utc);

type FilterDatePickerProps = {
    value: Date | undefined;
    onChange: (value: Date | null) => void;
    label?: string;
    placeholder?: string;
    isDisabled?: boolean;
    minDate?: Date;
    maxDate?: Date;
    showClear?: boolean;
};

export default function FilterDatePicker({
    label,
    placeholder,
    value,
    isDisabled,
    onChange,
    minDate,
    maxDate,
    showClear = true,
}: FilterDatePickerProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK:Functions
    // ----------------------------------------------------------------------------------------------------
    function handleDateChange(date: Date | null | undefined, onChange: (value: Date | null) => void): void {
        if (!date) {
            onChange(null);
            return;
        }
        onChange(date);
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div className="relative min-w-0 flex-1">
            <DateInput
                date={value}
                label={label}
                placeholder={placeholder}
                disabled={isDisabled}
                minDate={minDate}
                maxDate={maxDate}
                onChange={(date): void => handleDateChange(date, onChange)}
            />
            {showClear && value != null && (
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-8 top-1/2 size-6 -translate-y-1/2 z-10"
                    disabled={isDisabled}
                    aria-label="Clear date"
                    onClick={(): void => onChange(null)}
                >
                    <X className="size-3.5 text-muted-foreground hover:text-foreground" />
                </Button>
            )}
        </div>
    );
}
