import type { JSX } from 'react';

import clsx from 'clsx';

import type { Adaptive } from '@/components/types/Adaptive';
import type { AlignContent } from '@/components/types/AlignContent';
import type { AlignItems } from '@/components/types/AlignItems';
import type { Color } from '@/components/types/Color';
import type { FlexWrap } from '@/components/types/FlexWrap';
import type { Height } from '@/components/types/Height';
import type { Justify } from '@/components/types/Justify';
import type { Opacity } from '@/components/types/Opacity';
import type { PaddingSize } from '@/components/types/PaddingSize';
import type { Radius } from '@/components/types/Radius';
import type { Width } from '@/components/types/Width';

import Stack from '../Stack';

type HStackProps = {
    children: React.ReactNode;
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
    isReversed?: boolean;
    className?: string;
    testId?: string;
};

export default function HStack({
    children,
    isReversed,
    wrap,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    height,
    justify = 'center',
    alignItems = 'center',
    alignContent = 'center',
    width = 'full',
    gap,
    backgroundColor,
    backgroundOpacity,
    borderRadius,
    hGap,
    vGap,
    className,
    testId,
}: HStackProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Stack
            direction={isReversed ? 'horizontal-reverse' : 'horizontal'}
            wrap={wrap}
            justify={justify}
            alignItems={alignItems}
            width={width}
            gap={gap}
            hGap={hGap}
            vGap={vGap}
            padding={padding}
            hPadding={hPadding}
            vPadding={vPadding}
            sPadding={sPadding}
            ePadding={ePadding}
            tPadding={tPadding}
            bPadding={bPadding}
            height={height}
            backgroundColor={backgroundColor}
            backgroundOpacity={backgroundOpacity}
            borderRadius={borderRadius}
            alignContent={alignContent}
            className={clsx(className)}
            testId={testId}
        >
            {children}
        </Stack>
    );
}
