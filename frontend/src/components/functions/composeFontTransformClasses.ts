import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';
import type { FontTransform } from '../types/FontTransform';

export function composeFontTransformClasses(transform: Adaptive<FontTransform>): string {
    if (typeof transform === 'object') {
        return clsx(
            transform.base && transform.base,
            transform.sm && `sm:${transform.sm}`,
            transform.md && `md:${transform.md}`,
            transform.lg && `lg:${transform.lg}`,
            transform.xl && `xl:${transform.xl}`,
            transform['2xl'] && `2xl:${transform['2xl']}`
        );
    }

    return transform;
}
