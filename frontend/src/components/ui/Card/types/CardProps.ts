import type { Adaptive } from '@/components/types/Adaptive';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { PaddingSize } from '@/components/types/PaddingSize';
import type { Radius } from '@/components/types/Radius';
import type { Shade } from '@/components/types/Shade';
import type { Shadow } from '@/components/types/Shadow';

import type { CardActionProps } from '../components/CardAction';
import type { CardContentProps } from '../components/CardContent';
import type { CardDescriptionProps } from '../components/CardDescription';
import type { CardFooterProps } from '../components/CardFooter';
import type { CardHeaderProps } from '../components/CardHeader';
import type { CardTitleProps } from '../components/CardTitle';

export type CardProps = React.ComponentProps<'div'> &
    CardHeaderProps &
    CardTitleProps &
    CardDescriptionProps &
    CardActionProps &
    CardContentProps &
    CardFooterProps & {
        backgroundColor?: Adaptive<Color>;
        backgroundShade?: Adaptive<Shade>;
        borderRadius?: Adaptive<Radius>;
        borderWidth?: Adaptive<BorderWidth>;
        borderColor?: Adaptive<Color>;
        shadow?: Adaptive<Shadow>;
        padding?: Adaptive<PaddingSize>;
        sPadding?: Adaptive<PaddingSize>;
        ePadding?: Adaptive<PaddingSize>;
        tPadding?: Adaptive<PaddingSize>;
        bPadding?: Adaptive<PaddingSize>;
        hPadding?: Adaptive<PaddingSize>;
        vPadding?: Adaptive<PaddingSize>;
        gap?: Adaptive<number>;
        hGap?: Adaptive<number>;
        vGap?: Adaptive<number>;
        className?: string;
        testId?: string;
    };
