import type { JSX } from 'react';

import { Indicator } from '@radix-ui/react-checkbox';
import { CheckIcon } from 'lucide-react';

import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeRingColorClasses } from '@/components/functions/composeRingColorClasses';
import { composeRingWidthClasses } from '@/components/functions/composeRingWidthClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeSizeClasses } from '@/components/functions/composeSizeClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { Radius } from '@/components/types/Radius';
import type { RingWidth } from '@/components/types/RingWidth';
import type { Shade } from '@/components/types/Shade';
import type { Shadow } from '@/components/types/Shadow';
import type { Size } from '@/components/types/Size';
import { cn } from '@/components/utils';

export type CheckboxIndicatorProps = {
    indicatorBackgroundColor?: Adaptive<Color>;
    indicatorBackgroundShade?: Adaptive<Shade>;
    iconColor?: Adaptive<Color>;
    iconSize?: Adaptive<Size>;
    borderRadius?: Adaptive<Radius>;
    borderWidth?: Adaptive<BorderWidth>;
    shadow?: Adaptive<Shadow>;
    borderColor?: Adaptive<Color>;
    size?: Adaptive<Size>;
    iconClassName?: string;
    indicatorClassName?: string;
    ringColor?: Adaptive<Color>;
    ringWidth?: Adaptive<RingWidth>;
    testId?: string;
    defaultChecked?: boolean;
};

export default function CheckboxIndicator({
    indicatorBackgroundColor,
    iconColor,
    iconSize,
    borderRadius,
    shadow,
    size,
    ringColor,
    ringWidth,
    testId = testIds.checkbox.indicator,
    indicatorClassName,
    iconClassName,
}: Omit<CheckboxIndicatorProps, 'defaultChecked'>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Constants / Variables
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex items-center justify-center text-current transition-none';

    const iconClasses = 'size-3.5';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Indicator
            data-testid={testId}
            data-slot="checkbox-indicator"
            className={cn(
                baseClasses,
                indicatorBackgroundColor && composeBackgroundColorClasses(indicatorBackgroundColor),
                shadow && composeShadowClasses(shadow),
                borderRadius && composeRadiusClasses(borderRadius),
                size && composeSizeClasses(size),
                ringColor && composeRingColorClasses(ringColor),
                ringWidth && composeRingWidthClasses(ringWidth),
                indicatorClassName
            )}
        >
            <CheckIcon
                data-testid={testIds.checkbox.icon}
                className={cn(
                    iconClasses,
                    iconColor && composeFontColorClasses(iconColor),
                    iconSize && composeSizeClasses(iconSize),
                    iconClassName
                )}
            />
        </Indicator>
    );
}
