import type { JSX } from 'react';

import * as SwitchPrimitive from '@radix-ui/react-switch';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { Shade } from '@/components/types/Shade';
import type { Shadow } from '@/components/types/Shadow';
import { composeSwitcherThumbSizeClasses } from '@/components/ui/Switcher/functions/composeSwitcherThumbSizeClasses';
import type { SwitcherSize } from '@/components/ui/Switcher/types/SwitcherSize';
import { cn } from '@/components/utils';

export type SwitcherThumbProps = React.ComponentProps<typeof SwitchPrimitive.Thumb> & {
    size?: Adaptive<SwitcherSize>;
    thumbBackgroundColor?: Adaptive<Color>;
    thumbBackgroundShade?: Adaptive<Shade>;
    thumbShadow?: Adaptive<Shadow>;
    testId?: string;
};

export default function SwitcherThumb({
    size = componentsConfig.switcher.switcherSize,
    thumbBackgroundColor,
    thumbShadow,
    testId = testIds.switcher.thumb,
    className,
    ...props
}: SwitcherThumbProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block rounded-full ring-0 transition-transform data-[state=unchecked]:translate-x-0';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <SwitchPrimitive.Thumb
            data-slot="switch-thumb"
            data-testid={testId}
            className={cn(
                baseClasses,
                composeSwitcherThumbSizeClasses(size),
                thumbBackgroundColor && composeBackgroundColorClasses(thumbBackgroundColor),
                thumbShadow && composeShadowClasses(thumbShadow),
                className
            )}
            {...props}
        />
    );
}
