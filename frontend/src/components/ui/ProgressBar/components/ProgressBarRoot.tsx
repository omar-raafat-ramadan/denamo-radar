import type { ComponentProps, JSX } from 'react';

import { Root } from '@radix-ui/react-progress';

import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { Opacity } from '@/components/types/Opacity';
import type { Radius } from '@/components/types/Radius';
import { cn } from '@/components/utils';

export type ProgressBarRootProps = ComponentProps<typeof Root> & {
    className?: string;
    backgroundColor?: Adaptive<Color>;
    opacity?: Adaptive<Opacity>;
    radius?: Adaptive<Radius>;
};

export default function ProgressBarRoot({ className, backgroundColor, opacity, radius, ...props }: ProgressBarRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'bg-primary/20 relative h-2 w-full overflow-hidden rounded-full';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Root
            data-slot="progress"
            data-testid={testIds.progressBar.root}
            className={cn(
                baseClasses,
                backgroundColor && composeBackgroundColorClasses(backgroundColor),
                opacity !== undefined && composeOpacityClasses(opacity),
                radius && composeRadiusClasses(radius),
                className
            )}
            {...props}
        />
    );
}
