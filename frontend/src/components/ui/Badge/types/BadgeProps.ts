import type { JSX } from 'react';

import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';
import type { IconType } from '@/components/types/IconType';
import type { Opacity } from '@/components/types/Opacity';
import type { Padding } from '@/components/types/Padding';
import type { Radius } from '@/components/types/Radius';
import type { Shadow } from '@/components/types/Shadow';
import type { Size } from '@/components/types/Size';

import type { BadgeVariant } from './BadgeVariant';

export type BadgeProps = JSX.IntrinsicElements['span'] & {
    variant?: BadgeVariant;
    asChild?: boolean;
    backgroundColor?: Adaptive<Color>;
    borderColor?: Adaptive<Color>;
    opacity?: Adaptive<Opacity>;
    shadow?: Adaptive<Shadow>;
    fontSize?: Adaptive<FontSize>;
    fontWeight?: Adaptive<FontWeight>;
    radius?: Adaptive<Radius>;
    fontColor?: Adaptive<Color>;
    padding?: Adaptive<Padding>;
    sPadding?: Adaptive<Padding>;
    ePadding?: Adaptive<Padding>;   
    tPadding?: Adaptive<Padding>;
    bPadding?: Adaptive<Padding>;
    hPadding?: Adaptive<Padding>;
    vPadding?: Adaptive<Padding>;
    prefixIcon?: IconType;
    prefixIconColor?: Adaptive<Color>;
    prefixIconSize?: Adaptive<Size>;
    suffixIcon?: IconType;  
    suffixIconColor?: Adaptive<Color>;
    suffixIconSize?: Adaptive<Size>;
    className?: string;
    testId?: string;
};
