import clsx from 'clsx';

import type { Adaptive } from '@/components/types/Adaptive';
import type { ImageObjectFit } from '@/components/ui/Image/types/ImageObjectFit';

import { objectFitClasses } from '../classes/objectFitClasses';

/**
 * Compose object-fit classes for image components
 * @param objectFit - The object-fit value (can be adaptive)
 * @returns CSS class string for object-fit
 */
export function composeObjectFitClasses(objectFit: Adaptive<ImageObjectFit>): string {
    if (typeof objectFit === 'object') {
        return clsx(
            objectFit.base && objectFitClasses[objectFit.base],
            objectFit.sm && objectFitClasses[objectFit.sm],
            objectFit.md && objectFitClasses[objectFit.md],
            objectFit.lg && objectFitClasses[objectFit.lg],
            objectFit.xl && objectFitClasses[objectFit.xl],
            objectFit['2xl'] && objectFitClasses[objectFit['2xl']]
        );
    }

    return objectFitClasses[objectFit];
}
