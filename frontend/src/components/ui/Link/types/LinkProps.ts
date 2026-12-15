import type { ComponentProps } from 'react';

import type NextLink from 'next/link';

import type { Adaptive } from '@/components/types/Adaptive';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';
import type { IconType } from '@/components/types/IconType';
import type { Opacity } from '@/components/types/Opacity';
import type { Padding } from '@/components/types/Padding';
import type { Radius } from '@/components/types/Radius';
import type { Shadow } from '@/components/types/Shadow';
import type { Size } from '@/components/types/Size';

import type { LinkSize } from './LinkSize';
import type { LinkVariant } from './LinkVariant';
import type { Target } from './Target';

export type LinkProps = ComponentProps<typeof NextLink> & {
    disabled?: boolean;
    variant?: LinkVariant;
    backgroundColor?: Adaptive<Color>;
    hoverBackgroundColor?: Adaptive<Color>;
    opacity?: Adaptive<Opacity>;
    hoverOpacity?: Adaptive<Opacity>;
    shadow?: Adaptive<Shadow>;
    fontSize?: Adaptive<FontSize>;
    fontWeight?: Adaptive<FontWeight>;
    radius?: Adaptive<Radius>;
    fontColor?: Adaptive<Color>;
    hoverFontColor?: Adaptive<Color>;
    prefixIcon?: IconType;
    prefixIconColor?: Adaptive<Color>;
    prefixIconSize?: Adaptive<Size>;
    suffixIcon?: IconType;  
    suffixIconColor?: Adaptive<Color>;
    suffixIconSize?: Adaptive<Size>;
    target?: Target;
    padding?: Adaptive<Padding>;
    sPadding?: Adaptive<Padding>;
    ePadding?: Adaptive<Padding>;
    tPadding?: Adaptive<Padding>;
    bPadding?: Adaptive<Padding>;
    hPadding?: Adaptive<Padding>;
    vPadding?: Adaptive<Padding>;
    border?: Adaptive<BorderWidth>;
    size?: LinkSize;
    className?: string;
    testId?: string;
};
