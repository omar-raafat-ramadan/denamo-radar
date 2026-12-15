import type { ComponentProps, JSX } from 'react';

import { Root } from '@radix-ui/react-slider';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type SliderRootProps = ComponentProps<typeof Root> & {
    className?: string;
    defaultValue?: number[];
    value?: number[];
    min?: number;
    max?: number;
};

export default function SliderRoot({
    className,
    defaultValue,
    value,
    min = componentsConfig.slider.min,
    max = componentsConfig.slider.max,
    ...props
}: SliderRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Root
            data-slot="slider"
            data-testid={testIds.slider.root}
            defaultValue={defaultValue}
            value={value}
            min={min}
            max={max}
            className={cn(baseClasses, className)}
            {...props}
        />
    );
}
