import type { JSX } from 'react';

import * as SwitchPrimitive from '@radix-ui/react-switch';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeFocusRingColorClasses } from '@/components/functions/composeFocusRingColorClasses';
import { composeFocusRingOffsetClasses } from '@/components/functions/composeFocusRingOffsetClasses';
import { composeFocusRingSizeClasses } from '@/components/functions/composeFocusRingSizeClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FocusRingOffset } from '@/components/types/FocusRingOffset';
import type { FocusRingSize } from '@/components/types/FocusRingSize';
import type { Opacity } from '@/components/types/Opacity';
import type { Shade } from '@/components/types/Shade';
import { composeCheckedBackgroundColorClasses } from '@/components/ui/Switcher/functions/composeCheckedBackgroundColorClasses';
import type { SwitcherSize } from '@/components/ui/Switcher/types/SwitcherSize';
import { cn } from '@/components/utils';

import { composeSwitcherSizeClasses } from '../functions/composeSwitcherSizeClasses';

import SwitcherThumb from './SwitcherThumb';

export type SwitcherRootProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
    backgroundColor?: Adaptive<Color>;
    backgroundColorOpacity?: Adaptive<Opacity>;
    focusRingOffset?: Adaptive<FocusRingOffset>;
    focusRingSize?: Adaptive<FocusRingSize>;
    focusRingColor?: Adaptive<Color>;
    checkedBackgroundColor?: Adaptive<Color>;
    checkedBackgroundShade?: Adaptive<Shade>;
    switcherSize?: Adaptive<SwitcherSize>;
    disabled?: boolean;
    className?: string;
    testId?: string;
};

export default function SwitcherRoot({
    backgroundColor = componentsConfig.switcher.backgroundColor,
    backgroundColorOpacity,
    focusRingOffset,
    focusRingSize,
    focusRingColor,
    checkedBackgroundColor = componentsConfig.switcher.checkedBackgroundColor,
    switcherSize = componentsConfig.switcher.switcherSize,
    disabled,
    className,
    testId = testIds.switcher.root,
    ...props
}: SwitcherRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'peer focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <SwitchPrimitive.Root
            data-slot="switch"
            data-testid={testId}
            disabled={disabled}
            className={cn(
                baseClasses,
                composeBackgroundColorClasses(backgroundColor),
                focusRingOffset && composeFocusRingOffsetClasses(focusRingOffset),
                focusRingSize && composeFocusRingSizeClasses(focusRingSize),
                focusRingColor && composeFocusRingColorClasses(focusRingColor),
                composeCheckedBackgroundColorClasses(checkedBackgroundColor),
                backgroundColorOpacity && composeOpacityClasses(backgroundColorOpacity),
                composeSwitcherSizeClasses(switcherSize),
                className
            )}
            {...props}
        >
            {/*SwitcherThumb (icon)*/}
            <SwitcherThumb size={switcherSize} {...props} />
        </SwitchPrimitive.Root>
    );
}
