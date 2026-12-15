import type { ComponentProps, JSX } from 'react';

import { Thumb } from '@radix-ui/react-slider';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type SliderThumbProps = ComponentProps<typeof Thumb> & {
    className?: string;
};

export default function SliderThumb({ className, ...props }: SliderThumbProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'border-primary bg-background ring-ring/50 block size-4 shrink-0 rounded-full border shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Thumb
            data-slot="slider-thumb"
            data-testid={testIds.slider.thumb}
            className={cn(baseClasses, className)}
            {...props}
        />
    );
}
