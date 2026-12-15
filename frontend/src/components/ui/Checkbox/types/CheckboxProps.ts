import type { JSX } from 'react';

import type * as CheckboxPrimitive from '@radix-ui/react-checkbox';

import type { Adaptive } from '@/components/types/Adaptive';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';
import type { IconType } from '@/components/types/IconType';
import type { Justify } from '@/components/types/Justify';
import type { PaddingSize } from '@/components/types/PaddingSize';
import type { Radius } from '@/components/types/Radius';
import type { Shade } from '@/components/types/Shade';
import type { Shadow } from '@/components/types/Shadow';
import type { Size } from '@/components/types/Size';

import type { CheckboxIndicatorProps } from '../components/CheckboxIndicator';

export type CheckboxProps = Omit<React.ComponentProps<typeof CheckboxPrimitive.Root>, 'defaultChecked'> &
    CheckboxIndicatorProps & {
        justify?: Adaptive<Justify>;
        backgroundColor?: Adaptive<Color>;
        backgroundShade?: Adaptive<Shade>;
        label?: string | JSX.Element;
        labelSize?: Adaptive<FontSize>;
        labelColor?: Adaptive<Color>;
        labelWeight?: Adaptive<FontWeight>;
        description?: string | JSX.Element;
        descriptionSize?: Adaptive<FontSize>;
        descriptionColor?: Adaptive<Color>;
        descriptionWeight?: Adaptive<FontWeight>;
        shadow?: Adaptive<Shadow>;
        borderRadius?: Adaptive<Radius>;
        borderColor?: Adaptive<Color>;
        borderWidth?: Adaptive<BorderWidth>;
        size?: Adaptive<Size>;
        isDisabled?: boolean;
        disabledTextColor?: Adaptive<Color>;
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
        testId?: string;
        checkIcon?: IconType;
        className?: string;
    };
