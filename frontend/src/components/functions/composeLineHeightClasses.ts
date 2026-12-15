import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';
import type { LineHeight } from '../types/LineHeight';

export function composeLineHeightClasses(lineHeight: Adaptive<LineHeight>): string {
    if (typeof lineHeight === 'object') {
        return clsx(
            lineHeight.base && `leading-${lineHeight.base}`,
            lineHeight.sm && `sm:leading-${lineHeight.sm}`,
            lineHeight.md && `md:leading-${lineHeight.md}`,
            lineHeight.lg && `lg:leading-${lineHeight.lg}`,
            lineHeight.xl && `xl:leading-${lineHeight.xl}`,
            lineHeight['2xl'] && `2xl:leading-${lineHeight['2xl']}`
        );
    }

    return `leading-${lineHeight}`;
}
