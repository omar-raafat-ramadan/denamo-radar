import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';
import type { FontDecoration } from '../types/FontDecoration';

export function composeFontDecorationClasses(decoration: Adaptive<FontDecoration>): string {
    if (typeof decoration === 'object') {
        return clsx(
            decoration.base && decoration.base,
            decoration.sm && `sm:${decoration.sm}`,
            decoration.md && `md:${decoration.md}`,
            decoration.lg && `lg:${decoration.lg}`,
            decoration.xl && `xl:${decoration.xl}`,
            decoration['2xl'] && `2xl:${decoration['2xl']}`
        );
    }

    return decoration;
}
