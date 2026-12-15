import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { Opacity } from '../types/Opacity';

export function composeHoverOpacityClasses(opacity: Adaptive<Opacity>): string {
    if (typeof opacity === 'object') {
        const hoverOpacityClasses = cva('', {
            variants: {
                base: {
                    0: 'hover:opacity-0',
                    10: 'hover:opacity-10',
                    20: 'hover:opacity-20',
                    30: 'hover:opacity-30',
                    40: 'hover:opacity-40',
                    50: 'hover:opacity-50',
                    60: 'hover:opacity-60',
                    70: 'hover:opacity-70',
                    80: 'hover:opacity-80',
                    90: 'hover:opacity-90',
                    100: 'hover:opacity-100',
                },
                sm: {
                    0: 'hover:sm:opacity-0',
                    10: 'hover:sm:opacity-10',
                    20: 'hover:sm:opacity-20',
                    30: 'hover:sm:opacity-30',
                    40: 'hover:sm:opacity-40',
                    50: 'hover:sm:opacity-50',
                    60: 'hover:sm:opacity-60',
                    70: 'hover:sm:opacity-70',
                    80: 'hover:sm:opacity-80',
                    90: 'hover:sm:opacity-90',
                    100: 'hover:sm:opacity-100',
                },
                md: {
                    0: 'hover:md:opacity-0',
                    10: 'hover:md:opacity-10',
                    20: 'hover:md:opacity-20',
                    30: 'hover:md:opacity-30',
                    40: 'hover:md:opacity-40',
                    50: 'hover:md:opacity-50',
                    60: 'hover:md:opacity-60',
                    70: 'hover:md:opacity-70',
                    80: 'hover:md:opacity-80',
                    90: 'hover:md:opacity-90',
                    100: 'hover:md:opacity-100',
                },
                lg: {
                    0: 'hover:lg:opacity-0',
                    10: 'hover:lg:opacity-10',
                    20: 'hover:lg:opacity-20',
                    30: 'hover:lg:opacity-30',
                    40: 'hover:lg:opacity-40',
                    50: 'hover:lg:opacity-50',
                    60: 'hover:lg:opacity-60',
                    70: 'hover:lg:opacity-70',
                    80: 'hover:lg:opacity-80',
                    90: 'hover:lg:opacity-90',
                    100: 'hover:lg:opacity-100',
                },
                xl: {
                    0: 'hover:xl:opacity-0',
                    10: 'hover:xl:opacity-10',
                    20: 'hover:xl:opacity-20',
                    30: 'hover:xl:opacity-30',
                    40: 'hover:xl:opacity-40',
                    50: 'hover:xl:opacity-50',
                    60: 'hover:xl:opacity-60',
                    70: 'hover:xl:opacity-70',
                    80: 'hover:xl:opacity-80',
                    90: 'hover:xl:opacity-90',
                    100: 'hover:xl:opacity-100',
                },
                '2xl': {
                    0: 'hover:2xl:opacity-0',
                    10: 'hover:2xl:opacity-10',
                    20: 'hover:2xl:opacity-20',
                    30: 'hover:2xl:opacity-30',
                    40: 'hover:2xl:opacity-40',
                    50: 'hover:2xl:opacity-50',
                    60: 'hover:2xl:opacity-60',
                    70: 'hover:2xl:opacity-70',
                    80: 'hover:2xl:opacity-80',
                    90: 'hover:2xl:opacity-90',
                    100: 'hover:2xl:opacity-100',
                },
            },
        });
        return hoverOpacityClasses({
            base: opacity.base,
            sm: opacity.sm,
            md: opacity.md,
            lg: opacity.lg,
            xl: opacity.xl,
            '2xl': opacity['2xl'],
        });
    }

    const hoverOpacityClasses = cva('', {
        variants: {
            opacity: {
                0: 'hover:opacity-0',
                10: 'hover:opacity-10',
                20: 'hover:opacity-20',
                30: 'hover:opacity-30',
                40: 'hover:opacity-40',
                50: 'hover:opacity-50',
                60: 'hover:opacity-60',
                70: 'hover:opacity-70',
                80: 'hover:opacity-80',
                90: 'hover:opacity-90',
                100: 'hover:opacity-100',
            },
        },
    });
    return hoverOpacityClasses({
        opacity,
    });
}
