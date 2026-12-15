import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';

export function composeGridColStartClasses(colStart: Adaptive<number>): string {
    if (typeof colStart === 'object') {
        return clsx(
            colStart.base && `col-start-${colStart.base}`,
            colStart.sm && `sm:col-start-${colStart.sm}`,
            colStart.md && `md:col-start-${colStart.md}`,
            colStart.lg && `lg:col-start-${colStart.lg}`,
            colStart.xl && `xl:col-start-${colStart.xl}`,
            colStart['2xl'] && `2xl:col-start-${colStart['2xl']}`
        );
    }

    return `col-start-${colStart}`;
}
