import type { JSX } from 'react';

import clsx from 'clsx';

import type { Adaptive } from '@/components/types/Adaptive';
import type { AlignContent } from '@/components/types/AlignContent';
import type { AlignItems } from '@/components/types/AlignItems';
import type { Color } from '@/components/types/Color';
import type { FlexWrap } from '@/components/types/FlexWrap';
import type { Height } from '@/components/types/Height';
import type { Justify } from '@/components/types/Justify';
import type { PaddingSize } from '@/components/types/PaddingSize';
import type { Radius } from '@/components/types/Radius';
import type { Width } from '@/components/types/Width';

import Stack from '../Stack';

type VStackProps = {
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
    borderRadius?: Adaptive<Radius>;
    isReversed?: boolean;
    //divider?: React.ReactNode;
    className?: string;
};

export default function VStack({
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
    justify = 'start',
    alignItems = 'start',
    alignContent = 'start',
    width = 'full',
    gap,
    backgroundColor,
    borderRadius,
    hGap,
    vGap,
    className,
}: VStackProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Stack
            direction={isReversed ? 'vertical-reverse' : 'vertical'}
            wrap={wrap}
            justify={justify}
            alignItems={alignItems}
            width={width}
            gap={gap}
            hGap={hGap}
            vGap={vGap}
            padding={padding}
            sPadding={sPadding}
            ePadding={ePadding}
            tPadding={tPadding}
            bPadding={bPadding}
            hPadding={hPadding}
            vPadding={vPadding}
            height={height}
            backgroundColor={backgroundColor}
            borderRadius={borderRadius}
            alignContent={alignContent}
            className={clsx(className)}
        >
            {children}
        </Stack>
    );
}
