import type { JSX } from 'react';

import { TabsTrigger as TabsTriggerPrimitive } from '@radix-ui/react-tabs';

import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBorderWidthClasses } from '@/components/functions/composeBorderWidthClasses';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { Opacity } from '@/components/types/Opacity';
import type { Radius } from '@/components/types/Radius';
import { cn } from '@/components/utils';

import { composeActiveBackgroundColorClasses } from '../functions/composeActiveBackgroundColor';
import { composeActiveFontColorClasses } from '../functions/composeActiveFontColorClasses';
import { composeActiveOpacityClasses } from '../functions/composeActiveOpacityClasses';
import { composeActiveSvgColorClasses } from '../functions/composeActiveSvgColorClasses';

export type TabsTriggerProps = React.ComponentProps<typeof TabsTriggerPrimitive> & {
    className?: string;
    backgroundColor?: Adaptive<Color>;
    radius?: Adaptive<Radius>;
    activeBackgroundColor?: Adaptive<Color>;
    textColor?: Adaptive<Color>;
    activeTextColor?: Adaptive<Color>;
    borderWidth?: Adaptive<BorderWidth>;
    opacity?: Adaptive<Opacity>;
    activeOpacity?: Adaptive<Opacity>;
    isDisabled?: boolean;
    testId?: string;
};

export default function TabsTrigger({
    backgroundColor,
    activeBackgroundColor,
    radius,
    textColor,
    activeTextColor,
    borderWidth,
    opacity,
    activeOpacity,
    className,
    testId = testIds.tabs.trigger,
    ...props
}: TabsTriggerProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Variables
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 m-2 rounded-sm border border-transparent px-2 py-4 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50  [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <TabsTriggerPrimitive
            data-testid={testId}
            data-slot="tabs-trigger"
            {...props}
            className={cn(
                baseClasses,
                backgroundColor && composeBackgroundColorClasses(backgroundColor),
                activeBackgroundColor && composeActiveBackgroundColorClasses(activeBackgroundColor),
                radius && composeRadiusClasses(radius),
                borderWidth && composeBorderWidthClasses(borderWidth),
                textColor && composeFontColorClasses(textColor),
                activeTextColor && composeActiveFontColorClasses(activeTextColor),
                activeTextColor && composeActiveSvgColorClasses(activeTextColor),
                opacity !== undefined && composeOpacityClasses(opacity),
                activeOpacity !== undefined && composeActiveOpacityClasses(activeOpacity),
                className
            )}
        />
    );
}
