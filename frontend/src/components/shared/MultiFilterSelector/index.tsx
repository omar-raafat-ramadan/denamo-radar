import type { JSX } from 'react';

import type { Option } from '@/components/types/Option';
import MultiSelect from '@/components/ui/MultiSelect';
import { cn } from '@/components/utils';

type MultiFilterSelectorProps = {
    items: Option[];
    value: Array<string | number>;
    onChange: (values: Array<string | number>) => void;
    label?: string;
    isDisabled?: boolean;
    placeholder?: string;
    className?: string;
};

export default function MultiFilterSelector({
    label,
    isDisabled,
    placeholder,
    items,
    value,
    onChange,
    className,
}: MultiFilterSelectorProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <MultiSelect
            items={items}
            value={value}
            isDisabled={isDisabled}
            label={label ?? ''}
            placeholder={placeholder ?? ''}
            className={cn('w-full', className)}
            onChange={onChange}
        />
    );
}
