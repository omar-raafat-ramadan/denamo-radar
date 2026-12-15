import type { JSX } from 'react';

import type { Option } from '@/components/types/Option';
import { Combobox } from '@/components/ui/Combobox';
import { cn } from '@/components/utils';

type FilterSelectorProps = {
    items: Option[];
    value: Option | null;
    onChange: (value: Option | null) => void;
    label?: string;
    placeholder?: string;
    isDisabled?: boolean;
    className?: string;
};

export default function FilterSelector({
    label,
    placeholder,
    items,
    value,
    isDisabled,
    onChange,
    className,
}: FilterSelectorProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Combobox<Option>
            disabled={isDisabled}
            options={items}
            value={value}
            idKey="id"
            labelKey="title"
            label={label ?? ''}
            placeholder={placeholder ?? ''}
            className={cn('w-full', className)}
            onChange={(value): void => {
                onChange(value ?? null);
            }}
        />
    );
}
