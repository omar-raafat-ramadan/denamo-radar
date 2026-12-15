import type { JSX } from 'react';

import { composeAlignContentClasses } from '@/components/functions/composeAlignContentClasses';
import { composeAlignItemsClasses } from '@/components/functions/composeAlignItemsClasses';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBottomPaddingClasses } from '@/components/functions/composeBottomPaddingClasses';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeFlexDirectionClasses } from '@/components/functions/composeFlexDirectionClasses';
import { composeFlexWrapClasses } from '@/components/functions/composeFlexWrapClasses';
import { composeGapSizeClasses } from '@/components/functions/composeGapSizeClasses';
import { composeHeightClasses } from '@/components/functions/composeHeightClasses';
import { composeHorizontalGapSizeClasses } from '@/components/functions/composeHorizontalGapSizeClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composeJustifyClasses } from '@/components/functions/composeJustifyClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import { composeTopPaddingClasses } from '@/components/functions/composeTopPaddingClasses';
import { composeVerticalGapSizeClasses } from '@/components/functions/composeVerticalGapSizeClasses';
import { composeVerticalPaddingClasses } from '@/components/functions/composeVerticalPaddingClasses';
import { composeWidthClasses } from '@/components/functions/composeWidthClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { AlignContent } from '@/components/types/AlignContent';
import type { AlignItems } from '@/components/types/AlignItems';
import type { Color } from '@/components/types/Color';
import type { FlexDirection } from '@/components/types/FlexDirection';
import type { FlexWrap } from '@/components/types/FlexWrap';
import type { Height } from '@/components/types/Height';
import type { Justify } from '@/components/types/Justify';
import type { Opacity } from '@/components/types/Opacity';
import type { PaddingSize } from '@/components/types/PaddingSize';
import type { Radius } from '@/components/types/Radius';
import type { Width } from '@/components/types/Width';
import { cn } from '@/components/utils';

type StackProps = {
    children: React.ReactNode;
    direction?: Adaptive<FlexDirection>;
    wrap?: Adaptive<FlexWrap>;
    justify?: Adaptive<Justify>;
    alignItems?: Adaptive<AlignItems>;
    alignContent?: Adaptive<AlignContent>;
    width?: Adaptive<Width>;
    height?: Adaptive<Height>;
    gap?: Adaptive<number>;
    hGap?: Adaptive<number>;
    vGap?: Adaptive<number>;
    padding?: Adaptive<PaddingSize>;
    sPadding?: Adaptive<PaddingSize>;
    ePadding?: Adaptive<PaddingSize>;
    tPadding?: Adaptive<PaddingSize>;
    bPadding?: Adaptive<PaddingSize>;
    hPadding?: Adaptive<PaddingSize>;
    vPadding?: Adaptive<PaddingSize>;
    backgroundColor?: Adaptive<Color>;
    backgroundOpacity?: Adaptive<Opacity>;
    borderRadius?: Adaptive<Radius>;
    //divider?: React.ReactNode;
    className?: string;
    testId?: string;
};

export default function Stack({
    children,
    direction = 'horizontal',
    wrap,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    height,
    justify = 'start',
    alignItems = 'start',
    alignContent = 'start',
    width = 'full',
    gap,
    backgroundColor,
    backgroundOpacity,
    borderRadius,
    hGap,
    vGap,
    className,
    testId,
}: StackProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            data-testid={testId}
            className={cn(
                'flex',
                composeJustifyClasses(justify),
                composeAlignItemsClasses(alignItems),
                composeAlignContentClasses(alignContent),
                composeWidthClasses(width),
                height && composeHeightClasses(height),
                composeFlexDirectionClasses(direction),
                wrap && composeFlexWrapClasses(wrap),
                gap != null ? composeGapSizeClasses(gap) : undefined,
                hGap != null ? composeHorizontalGapSizeClasses(hGap) : undefined,
                vGap != null ? composeVerticalGapSizeClasses(vGap) : undefined,
                padding && composePaddingClasses(padding),
                sPadding && composeStartPaddingClasses(sPadding),
                ePadding && composeEndPaddingClasses(ePadding),
                tPadding && composeTopPaddingClasses(tPadding),
                bPadding && composeBottomPaddingClasses(bPadding),
                hPadding && composeHorizontalPaddingClasses(hPadding),
                vPadding && composeVerticalPaddingClasses(vPadding),
                backgroundColor && composeBackgroundColorClasses(backgroundColor),
                backgroundOpacity && composeOpacityClasses(backgroundOpacity),
                borderRadius && composeRadiusClasses(borderRadius),
                className
            )}
        >
            {children}
        </div>
    );
}
