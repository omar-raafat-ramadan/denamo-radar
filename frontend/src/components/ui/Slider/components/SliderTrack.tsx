import type { ComponentProps, JSX } from 'react';

import { Track } from '@radix-ui/react-slider';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type SliderTrackProps = ComponentProps<typeof Track> & {
    className?: string;
};

export default function SliderTrack({ className, ...props }: SliderTrackProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Track
            data-slot="slider-track"
            data-testid={testIds.slider.track}
            className={cn(baseClasses, className)}
            {...props}
        />
    );
}
