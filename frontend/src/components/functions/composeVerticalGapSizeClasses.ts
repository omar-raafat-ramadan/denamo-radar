import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';

export function composeVerticalGapSizeClasses(vGap: Adaptive<number>): string {
    if (typeof vGap === 'object') {
        return clsx(
            vGap.base !== undefined ? `gap-y-${vGap.base}` : undefined,
            vGap.sm !== undefined ? `sm:gap-y-${vGap.sm}` : undefined,
            vGap.md !== undefined ? `md:gap-y-${vGap.md}` : undefined,
            vGap.lg !== undefined ? `lg:gap-y-${vGap.lg}` : undefined,
            vGap.xl !== undefined ? `xl:gap-y-${vGap.xl}` : undefined,
            vGap['2xl'] !== undefined ? `2xl:gap-y-${vGap['2xl']}` : undefined
        );
    }

    return `gap-y-${vGap}`;
}
