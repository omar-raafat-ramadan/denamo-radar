import clsx from 'clsx';

import { fontOverflowClasses } from '../classes/fontOverflowClasses';
import type { Adaptive } from '../types/Adaptive';
import type { FontOverflow } from '../types/FontOverflow';

export function composeFontOverflowClasses(overflow: Adaptive<FontOverflow>): string {
    if (typeof overflow === 'object') {
        return clsx(
            overflow.base && fontOverflowClasses[overflow.base],
            overflow.sm && `sm:${fontOverflowClasses[overflow.sm]}`,
            overflow.md && `md:${fontOverflowClasses[overflow.md]}`,
            overflow.lg && `lg:${fontOverflowClasses[overflow.lg]}`,
            overflow.xl && `xl:${fontOverflowClasses[overflow.xl]}`,
            overflow['2xl'] && `2xl:${fontOverflowClasses[overflow['2xl']]}`
        );
    }

    return fontOverflowClasses[overflow];
}
