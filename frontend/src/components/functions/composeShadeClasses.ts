import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';
import type { Shade } from '../types/Shade';

export function composeShadeClasses(shade: Adaptive<Shade>): string {
    if (typeof shade === 'object') {
        return clsx(
            shade.base && `-${shade.base}`,
            shade.sm && `-${shade.sm}`,
            shade.md && `-${shade.md}`,
            shade.lg && `-${shade.lg}`,
            shade.xl && `-${shade.xl}`,
            shade['2xl'] && `-${shade['2xl']}`
        );
    }

    return `-${shade}`;
}
