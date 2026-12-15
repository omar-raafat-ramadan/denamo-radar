import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';

export function composeGridRowsClasses(rows: Adaptive<number>): string {
    if (typeof rows === 'object') {
        return clsx(
            rows.base && `grid-rows-${rows.base}`, 
            rows.sm && `sm:grid-rows-${rows.sm}`,
            rows.md && `md:grid-rows-${rows.md}`,
            rows.lg && `lg:grid-rows-${rows.lg}`,
            rows.xl && `xl:grid-rows-${rows.xl}`,
            rows['2xl'] && `2xl:grid-rows-${rows['2xl']}`
        );
    }

    return `grid-rows-${rows}`;
}
