import type { ComponentProps, JSX } from 'react';

import { Indicator } from '@radix-ui/react-progress';

import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import { cn } from '@/components/utils';

export type ProgressBarIndicatorProps = ComponentProps<typeof Indicator> & {
    className?: string;
    barColor?: Adaptive<Color>;
    value?: number;
};

export default function ProgressBarIndicator({ className, barColor, value, ...props }: ProgressBarIndicatorProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'bg-primary h-full w-full flex-1 transition-all';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Indicator
            data-slot="progress-indicator"
            data-testid={testIds.progressBar.indicator}
            className={cn(baseClasses, barColor && composeBackgroundColorClasses(barColor), className)}
            style={{ transform: `translateX(-${100 - (value ?? 0)}%)` }}
            {...props}
        />
    );
}
