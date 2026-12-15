import clsx from 'clsx';

import type { Adaptive } from '@/components/types/Adaptive';
import type { ImageAspectRatio } from '@/components/ui/Image/types/ImageAspectRatio';

import { aspectRatioClasses } from '../classes/aspectRatioClasses';

export function composeAspectRatioClasses(aspectRatio?: Adaptive<ImageAspectRatio>): string {
    if (!aspectRatio) return '';

    if (typeof aspectRatio === 'object') {
        return clsx(
            aspectRatio.base && aspectRatioClasses[aspectRatio.base],
            aspectRatio.sm && `sm:${aspectRatioClasses[aspectRatio.sm]}`,
            aspectRatio.md && `md:${aspectRatioClasses[aspectRatio.md]}`,
            aspectRatio.lg && `lg:${aspectRatioClasses[aspectRatio.lg]}`,
            aspectRatio.xl && `xl:${aspectRatioClasses[aspectRatio.xl]}`,
            aspectRatio['2xl'] && `2xl:${aspectRatioClasses[aspectRatio['2xl']]}`
        );
    }

    return aspectRatioClasses[aspectRatio] || '';
}
