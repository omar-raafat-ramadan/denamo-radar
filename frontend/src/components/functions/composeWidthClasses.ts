import clsx from 'clsx';

import { widthClasses } from '../classes/widthClasses';
import type { Adaptive } from '../types/Adaptive';
import type { Width } from '../types/Width';

export function composeWidthClasses(width: Adaptive<Width>): string {
    if (typeof width === 'object') {
        return clsx(
            width.base && widthClasses[width.base],
            width.sm && `sm:${widthClasses[width.sm]}`,
            width.md && `md:${widthClasses[width.md]}`,
            width.lg && `lg:${widthClasses[width.lg]}`,
            width.xl && `xl:${widthClasses[width.xl]}`,
            width['2xl'] && `2xl:${widthClasses[width['2xl']]}`
        );
    }

    return widthClasses[width];
}
