import type { Adaptive } from '@/components/types/Adaptive';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';
import type { IconType } from '@/components/types/IconType';
import type { Opacity } from '@/components/types/Opacity';
import type { Radius } from '@/components/types/Radius';
import type { Size } from '@/components/types/Size';

export type TabItem = {
    id: string;
    title: string;
    icon?: IconType;
    iconSize?: Size;
    iconColor?: Color;
    textSize?: FontSize;
    textColor?: Color;
    textWeight?: FontWeight;
    backgroundColor?: Adaptive<Color>;
    opacity?: Adaptive<Opacity>;
    activeOpacity?: Adaptive<Opacity>;
    activeBackgroundColor?: Adaptive<Color>;
    activeTextColor?: Adaptive<Color>;
    borderWidth?: Adaptive<BorderWidth>;
    radius?: Adaptive<Radius>;
    isDisabled?: boolean;
};
