import React from 'react';

import clsx from 'clsx';

import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBottomPaddingClasses } from '@/components/functions/composeBottomPaddingClasses';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeFontSizeClasses } from '@/components/functions/composeFontSizeClasses';
import { composeFontWeightClasses } from '@/components/functions/composeFontWeightClasses';
import { composeGapSizeClasses } from '@/components/functions/composeGapSizeClasses';
import { composeGridColEndClasses } from '@/components/functions/composeGridColEndClasses';
import { composeGridColStartClasses } from '@/components/functions/composeGridColStartClasses';
import { composeGridColumnsClasses } from '@/components/functions/composeGridColumnsClasses';
import { composeGridRowsClasses } from '@/components/functions/composeGridRowsClasses';
import { composeGridSizeClasses } from '@/components/functions/composeGridSizeClasses';
import { composeHorizontalGapSizeClasses } from '@/components/functions/composeHorizontalGapSizeClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import { composeTopPaddingClasses } from '@/components/functions/composeTopPaddingClasses';
import { composeVerticalGapSizeClasses } from '@/components/functions/composeVerticalGapSizeClasses';
import { composeVerticalPaddingClasses } from '@/components/functions/composeVerticalPaddingClasses';

import type { GridProps } from './types/GridProps';

export function Grid({
    children,
    container,
    backgroundColor,
    fontColor,
    fontSize,
    fontWeight,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    borderRadius,
    columns,
    rows,
    span,
    colStart,
    colEnd,
    gap,
    hGap,
    vGap,
    className,
}: GridProps): React.JSX.Element {
    // Auto-detect if this should be a container or item based on props
    const isContainer =
        container ?? (columns !== undefined || rows !== undefined || gap !== undefined || hGap !== undefined || vGap !== undefined);
    const isItem = !isContainer && (span !== undefined || colStart !== undefined || colEnd !== undefined);

    const gridClasses = clsx(
        // Grid container classes
        'grid',
        backgroundColor && composeBackgroundColorClasses(backgroundColor),
        fontColor && composeFontColorClasses(fontColor),
        fontWeight && composeFontWeightClasses(fontWeight),
        fontSize && composeFontSizeClasses(fontSize),
        padding && composePaddingClasses(padding),
        sPadding && composeStartPaddingClasses(sPadding),
        ePadding && composeEndPaddingClasses(ePadding),
        tPadding && composeTopPaddingClasses(tPadding),
        bPadding && composeBottomPaddingClasses(bPadding),
        hPadding && composeHorizontalPaddingClasses(hPadding),
        vPadding && composeVerticalPaddingClasses(vPadding),
        borderRadius && composeRadiusClasses(borderRadius),
        columns && composeGridColumnsClasses(columns),
        rows && composeGridRowsClasses(rows),
        // Grid item classes
        isItem && span && composeGridSizeClasses(span),
        isItem && colStart && composeGridColStartClasses(colStart),
        isItem && colEnd && composeGridColEndClasses(colEnd),

        // Spacing classes
        gap != null ? composeGapSizeClasses(gap) : undefined,
        hGap != null ? composeHorizontalGapSizeClasses(hGap) : undefined,
        vGap != null ? composeVerticalGapSizeClasses(vGap) : undefined,

        className
    );

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div className={gridClasses}>{children}</div>;
}
