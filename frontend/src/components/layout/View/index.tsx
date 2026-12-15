import type { JSX } from 'react';
import React from 'react';

import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBorderColorClasses } from '@/components/functions/composeBorderColorClasses';
import { composeBorderWidthClasses } from '@/components/functions/composeBorderWidthClasses';
import { composeBottomPaddingClasses } from '@/components/functions/composeBottomPaddingClasses';
import { composeDisplayClasses } from '@/components/functions/composeDisplayClasses';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeFontSizeClasses } from '@/components/functions/composeFontSizeClasses';
import { composeFontWeightClasses } from '@/components/functions/composeFontWeightClasses';
import { composeGapSizeClasses } from '@/components/functions/composeGapSizeClasses';
import { composeHeightClasses } from '@/components/functions/composeHeightClasses';
import { composeHorizontalGapSizeClasses } from '@/components/functions/composeHorizontalGapSizeClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composeHoverBackgroundColorClasses } from '@/components/functions/composeHoverBackgroundColorClasses';
import { composeHoverFontColorClasses } from '@/components/functions/composeHoverFontColorClasses';
import { composeMarginClasses } from '@/components/functions/composeMarginClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composeOverflowClasses } from '@/components/functions/composeOverflowClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composePositionClasses } from '@/components/functions/composePositionClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import { composeTopPaddingClasses } from '@/components/functions/composeTopPaddingClasses';
import { composeVerticalGapSizeClasses } from '@/components/functions/composeVerticalGapSizeClasses';
import { composeVerticalPaddingClasses } from '@/components/functions/composeVerticalPaddingClasses';
import { composeWidthClasses } from '@/components/functions/composeWidthClasses';
import { cn } from '@/components/utils';

import type { ViewProps } from './types/ViewProps';

export default function View({
    children,
    as: Component = 'div',
    backgroundColor,
    backgroundOpacity,
    hoverBackgroundColor,
    fontSize,
    fontWeight,
    fontColor,
    hoverFontColor,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    borderRadius,
    borderWidth,
    borderColor,
    shadow,
    position,
    overflow,
    gap,
    hGap,
    vGap,
    width = 'full',
    height = 'auto',
    display = 'block',
    margin,
    className,
    testId,
}: ViewProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const classes = cn(
        composeDisplayClasses(display),
        composeHeightClasses(height),
        composeWidthClasses(width),
        overflow && composeOverflowClasses(overflow),
        gap != null ? composeGapSizeClasses(gap) : undefined,
        hGap != null ? composeHorizontalGapSizeClasses(hGap) : undefined,
        vGap != null ? composeVerticalGapSizeClasses(vGap) : undefined,
        backgroundColor && composeBackgroundColorClasses(backgroundColor),
        backgroundOpacity && composeOpacityClasses(backgroundOpacity),
        fontSize && composeFontSizeClasses(fontSize),
        fontWeight && composeFontWeightClasses(fontWeight),
        fontColor && composeFontColorClasses(fontColor),
        !hPadding && !vPadding && !sPadding && !ePadding && !tPadding && !bPadding && padding && composePaddingClasses(padding),
        sPadding && composeStartPaddingClasses(sPadding),
        ePadding && composeEndPaddingClasses(ePadding),
        tPadding && composeTopPaddingClasses(tPadding),
        bPadding && composeBottomPaddingClasses(bPadding),
        hPadding && composeHorizontalPaddingClasses(hPadding),
        vPadding && composeVerticalPaddingClasses(vPadding),
        margin && composeMarginClasses(margin),
        borderRadius && composeRadiusClasses(borderRadius),
        borderColor && composeBorderColorClasses(borderColor),
        borderWidth && composeBorderWidthClasses(borderWidth),
        shadow && composeShadowClasses(shadow),
        position && composePositionClasses(position),
        overflow && composeOverflowClasses(overflow),
        hoverBackgroundColor && composeHoverBackgroundColorClasses(hoverBackgroundColor),
        hoverFontColor && composeHoverFontColorClasses(hoverFontColor),
        className
    );

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Component className={classes} data-testid={testId}>
            {children}
        </Component>
    );
}
