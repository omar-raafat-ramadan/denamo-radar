import type { JSX } from 'react';

import VStack from '@/components/layout/VStack';
import { cn } from '@/components/utils';

import Label from '../Label';

import SelectContent from './components/SelectContent';
import SelectGroup from './components/SelectGroup';
import SelectItem from './components/SelectItem';
import SelectRoot from './components/SelectRoot';
import SelectTrigger from './components/SelectTrigger';
import SelectValue from './components/SelectValue';

export type SelectProps<T> = {
    items: T[];
    value: T | null;
    onChange: (value: T | null) => void;
    idKey: keyof T;
    labelKey: keyof T;
    label: string;
    placeholder: string;
    defaultValue: T | null;
    triggerClassName?: string;
    isDisabled?: boolean;
    className?: string;
};

export default function Select<T>({
    items,
    idKey = 'id' as keyof T,
    labelKey = 'title' as keyof T,
    placeholder = 'Select an item',
    triggerClassName,
    label,
    value,
    onChange,
    defaultValue,
    isDisabled,
    className,
}: SelectProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function handleChange(value: string): void {
        const item = items.find((item) => item[idKey] === value);
        onChange(item ?? null);
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <VStack gap={3} className={cn('w-full', className)}>
            {label && <Label>{label}</Label>}
            <SelectRoot
                value={value?.[idKey] as string}
                defaultValue={defaultValue?.[idKey] as string}
                disabled={isDisabled}
                onValueChange={handleChange}
            >
                <SelectTrigger className={cn('w-full', triggerClassName)}>
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {items.map((item) => (
                            <SelectItem key={item[idKey] as string} value={item[idKey] as string}>
                                {item[labelKey] as string}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </SelectRoot>
        </VStack>
    );
}
