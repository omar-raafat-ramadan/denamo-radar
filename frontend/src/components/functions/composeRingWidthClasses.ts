import clsx from 'clsx';

import { ringWidthClasses } from '../classes/ringWidthClasses';
import type { Adaptive } from '../types/Adaptive';
import type { RingWidth } from '../types/RingWidth';

export function composeRingWidthClasses(ringWidth: Adaptive<RingWidth>): string {
    if (typeof ringWidth === 'object') {
        return clsx(
            ringWidth.base && ringWidthClasses[ringWidth.base],
            ringWidth.sm && `sm:${ringWidthClasses[ringWidth.sm]}`,
            ringWidth.md && `md:${ringWidthClasses[ringWidth.md]}`,
            ringWidth.lg && `lg:${ringWidthClasses[ringWidth.lg]}`,
            ringWidth.xl && `xl:${ringWidthClasses[ringWidth.xl]}`,
            ringWidth['2xl'] && `2xl:${ringWidthClasses[ringWidth['2xl']]}`
        );
    }

    return ringWidthClasses[ringWidth];
}
