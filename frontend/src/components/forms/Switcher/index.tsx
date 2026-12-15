import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import type { Adaptive } from '@/components/types/Adaptive';
import SwitcherRoot from '@/components/ui/Switcher/components/SwitcherRoot';
import type { SwitcherSize } from '@/components/ui/Switcher/types/SwitcherSize';

type FormSwitcherProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    switcherSize?: Adaptive<SwitcherSize>;
    disabled?: boolean;
    className?: string;
    onCheckedChange?: (checked: boolean) => void;
};

export default function FormSwitcher<T extends FieldValues>({
    form,
    name,
    switcherSize,
    disabled,
    className,
    onCheckedChange,
}: FormSwitcherProps<T>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Controller
            name={name}
            control={form.control}
            disabled={disabled}
            render={({ field }) => (
                <SwitcherRoot
                    switcherSize={switcherSize}
                    checked={field.value ?? false}
                    disabled={disabled}
                    className={className}
                    onCheckedChange={(checked: boolean) => {
                        field.onChange(checked);
                        onCheckedChange?.(checked);
                    }}
                />
            )}
        />
    );
}
