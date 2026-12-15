import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';

export function composeGridColEndClasses(colEnd: Adaptive<number>): string {
    if (typeof colEnd === 'object') {
        return clsx(
            colEnd.base && `col-end-${colEnd.base}`,
            colEnd.sm && `sm:col-end-${colEnd.sm}`,    
            colEnd.md && `md:col-end-${colEnd.md}`,
            colEnd.lg && `lg:col-end-${colEnd.lg}`,
            colEnd.xl && `xl:col-end-${colEnd.xl}`,
            colEnd['2xl'] && `2xl:col-end-${colEnd['2xl']}`
        );
    }

    return `col-end-${colEnd}`;
}
