import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';

export function composeGridSizeClasses(size: Adaptive<number>): string {
    if (typeof size === 'object') {
        return clsx(
            size.base && `col-span-${size.base}`,
            size.sm && `sm:col-span-${size.sm}`,
            size.md && `md:col-span-${size.md}`,
            size.lg && `lg:col-span-${size.lg}`,
            size.xl && `xl:col-span-${size.xl}`,
            size['2xl'] && `2xl:col-span-${size['2xl']}`
        );
    }

    return `col-span-${size}`;
}
