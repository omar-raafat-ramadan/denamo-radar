import { type JSX } from 'react';

import VStack from '@/components/layout/VStack';
import type { Option } from '@/components/types/Option';
import Label from '@/components/ui/Label';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/ToggleGroup';
import { cn } from '@/components/utils';

type ToggleFilterSelectorProps = {
    items: Option[];
    value: Option | null;
    onChange: (value: Option | null) => void;
    label?: string;
    isDisabled?: boolean;
    spacing?: number;
    variant?: 'outline' | 'default';
    className?: string;
};

export default function ToggleFilterSelector({
    items,
    value,
    onChange,
    label,
    isDisabled,
    spacing = 2,
    variant = 'outline',
    className,
}: ToggleFilterSelectorProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <VStack gap={3} className="w-full max-w-full overflow-x-auto">
            {label && <Label>{label}</Label>}
            <ToggleGroup
                type="single"
                variant={variant}
                color="secondary"
                disabled={isDisabled}
                spacing={spacing}
                size="sm"
                value={value?.id.toString() ?? ''}
                onValueChange={(value): void => {
                    onChange(items.find((item) => item.id.toString() === value) ?? null);
                }}
            >
                {items.map((item) => (
                    <ToggleGroupItem
                        key={item.id.toString()}
                        color="secondary"
                        value={item.id.toString()}
                        aria-label={item.title}
                        className={cn(
                            'data-[state=on]:bg-indigo-background data-[state=on]:border-indigo-foreground data-[state=on]:text-indigo-foreground data-[state=on]:*:[svg]:fill-indigo-foreground data-[state=on]:*:[svg]:stroke-indigo-foreground cursor-pointer',
                            className
                        )}
                    >
                        {item.icon} {item.title}
                    </ToggleGroupItem>
                ))}
            </ToggleGroup>
        </VStack>
    );
}
