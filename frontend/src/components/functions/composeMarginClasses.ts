import clsx from 'clsx';

import { marginClasses } from '../classes/marginClasses';
import type { Adaptive } from '../types/Adaptive';
import type { Margin } from '../types/Margin';

export function composeMarginClasses(margin: Adaptive<Margin>): string {
    if (typeof margin === 'object') {
        return clsx(
            margin.base && marginClasses[margin.base],
            margin.sm && marginClasses[margin.sm],
            margin.md && marginClasses[margin.md],
            margin.lg && marginClasses[margin.lg],
            margin.xl && marginClasses[margin.xl],
            margin['2xl'] && marginClasses[margin['2xl']]
        );
    }

    return marginClasses[margin];
}
