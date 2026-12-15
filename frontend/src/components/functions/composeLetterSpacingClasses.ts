import clsx from 'clsx';

import type { Adaptive } from '../types/Adaptive';
import type { LetterSpacing } from '../types/LetterSpacing';

export function composeLetterSpacingClasses(spacing: Adaptive<LetterSpacing>): string {
    if (typeof spacing === 'object') {
        return clsx(
            spacing.base && `tracking-${spacing.base}`,
            spacing.sm && `sm:tracking-${spacing.sm}`,
            spacing.md && `md:tracking-${spacing.md}`,
            spacing.lg && `lg:tracking-${spacing.lg}`,
            spacing.xl && `xl:tracking-${spacing.xl}`,
            spacing['2xl'] && `2xl:tracking-${spacing['2xl']}`
        );
    }

    return `tracking-${spacing}`;
}
