import type { JSX } from 'react';

import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';
import type { GridColumnNumber } from '@/components/types/GridColumnNumber';
import type { PaddingSize } from '@/components/types/PaddingSize';
import type { Radius } from '@/components/types/Radius';

export type GridProps = JSX.IntrinsicElements['div'] & {
    children: React.ReactNode;
    container?: boolean;
    backgroundColor?: Adaptive<Color>;
    fontColor?: Adaptive<Color>;
    fontSize?: Adaptive<FontSize>;
    fontWeight?: Adaptive<FontWeight>;
    columns?: Adaptive<GridColumnNumber>;
    rows?: Adaptive<number>;
    span?: Adaptive<number>;
    colStart?: Adaptive<number>;
    colEnd?: Adaptive<number>;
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
    borderRadius?: Adaptive<Radius>;
    className?: string;
    testId?: string;
};
