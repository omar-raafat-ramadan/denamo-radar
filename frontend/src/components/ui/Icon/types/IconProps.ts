import type { JSX } from 'react';

import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { IconType } from '@/components/types/IconType';
import type { Size } from '@/components/types/Size';

export type IconProps = Omit<JSX.IntrinsicElements['svg'], 'color' | 'size'> & {
    icon: IconType;
    size?: Adaptive<Size>;
    color?: Adaptive<Color>;
    activeColor?: Adaptive<Color>;
    dynamicColor?: string;
    role?: 'presentation' | 'img';
    className?: string;
    testId?: string;
};
