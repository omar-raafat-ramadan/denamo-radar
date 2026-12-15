import clsx from 'clsx';

import { heightClasses } from '../classes/heightClasses';
import type { Adaptive } from '../types/Adaptive';
import type { Height } from '../types/Height';

export function composeHeightClasses(height: Adaptive<Height>): string {
    if (typeof height === 'object') {
        return clsx(
            height.base && heightClasses[height.base],
            height.sm && `sm:${heightClasses[height.sm]}`,
            height.md && `md:${heightClasses[height.md]}`,
            height.lg && `lg:${heightClasses[height.lg]}`,
            height.xl && `xl:${heightClasses[height.xl]}`,
            height['2xl'] && `2xl:${heightClasses[height['2xl']]}`
        );
    }

    return heightClasses[height];
}
