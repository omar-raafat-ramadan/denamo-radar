import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';
import type { FontStyle } from '../types/FontStyle';

export function composeFontStyleClasses(style: Adaptive<FontStyle>): string {
    if (typeof style === 'object') {
        return clsx(
            style.base && style.base,
            style.sm && `sm:${style.sm}`,
            style.md && `md:${style.md}`,
            style.lg && `lg:${style.lg}`,
            style.xl && `xl:${style.xl}`,
            style['2xl'] && `2xl:${style['2xl']}`
        );
    }

    return style;
}
