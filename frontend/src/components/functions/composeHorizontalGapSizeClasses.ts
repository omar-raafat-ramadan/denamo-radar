import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';

export function composeHorizontalGapSizeClasses(hGap: Adaptive<number>): string {
    if (typeof hGap === 'object') {
        return clsx(
            hGap.base !== undefined ? `gap-x-${hGap.base}` : undefined, 
            hGap.sm !== undefined ? `sm:gap-x-${hGap.sm}` : undefined,
            hGap.md !== undefined ? `md:gap-x-${hGap.md}` : undefined,
            hGap.lg !== undefined ? `lg:gap-x-${hGap.lg}` : undefined,
            hGap.xl !== undefined ? `xl:gap-x-${hGap.xl}` : undefined,
            hGap['2xl'] !== undefined ? `2xl:gap-x-${hGap['2xl']}` : undefined
        );
    }

    return `gap-x-${hGap}`;
}
