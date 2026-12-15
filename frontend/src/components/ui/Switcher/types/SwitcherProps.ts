import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';

import type { SwitcherRootProps } from '../components/SwitcherRoot';
import type { SwitcherThumbProps } from '../components/SwitcherThumb';

export type SwitcherProps = SwitcherRootProps &
    SwitcherThumbProps & {
        title?: string;
        titleColor?: Adaptive<Color>;
        titleSize?: Adaptive<FontSize>;
        titleWeight?: Adaptive<FontWeight>;
        subtitle?: string;
        subtitleColor?: Adaptive<Color>;
        subtitleSize?: Adaptive<FontSize>;
        subtitleWeight?: Adaptive<FontWeight>;
        testId?: string;
        className?: string;
    };
