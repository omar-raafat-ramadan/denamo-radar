import type { ComponentProps, JSX } from 'react';

import { Range } from '@radix-ui/react-slider';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type SliderRangeProps = ComponentProps<typeof Range> & {
    className?: string;
};

export default function SliderRange({ className, ...props }: SliderRangeProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Range
            data-slot="slider-range"
            data-testid={testIds.slider.range}
            className={cn(baseClasses, className)}
            {...props}
        />
    );
}
