import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { Opacity } from '../types/Opacity';

export function composeOpacityClasses(opacity: Adaptive<Opacity>): string {
    if (typeof opacity === 'object') {
        const opacityClasses = cva('', {
            variants: {
                base: {
                    0: 'opacity-0',
                    10: 'opacity-10',
                    20: 'opacity-20',
                    30: 'opacity-30',
                    40: 'opacity-40',
                    50: 'opacity-50',
                    60: 'opacity-60',
                    70: 'opacity-70',
                    80: 'opacity-80',
                    90: 'opacity-90',
                    100: 'opacity-100',
                },
                sm: {
                    0: 'sm:opacity-0',
                    10: 'sm:opacity-10',
                    20: 'sm:opacity-20',
                    30: 'sm:opacity-30',
                    40: 'sm:opacity-40',
                    50: 'sm:opacity-50',
                    60: 'sm:opacity-60',
                    70: 'sm:opacity-70',
                    80: 'sm:opacity-80',
                    90: 'sm:opacity-90',
                    100: 'sm:opacity-100',
                },
                md: {
                    0: 'md:opacity-0',
                    10: 'md:opacity-10',
                    20: 'md:opacity-20',
                    30: 'md:opacity-30',
                    40: 'md:opacity-40',
                    50: 'md:opacity-50',
                    60: 'md:opacity-60',
                    70: 'md:opacity-70',
                    80: 'md:opacity-80',
                    90: 'md:opacity-90',
                    100: 'md:opacity-100',
                },
                lg: {
                    0: 'lg:opacity-0',
                    10: 'lg:opacity-10',
                    20: 'lg:opacity-20',
                    30: 'lg:opacity-30',
                    40: 'lg:opacity-40',
                    50: 'lg:opacity-50',
                    60: 'lg:opacity-60',
                    70: 'lg:opacity-70',
                    80: 'lg:opacity-80',
                    90: 'lg:opacity-90',
                    100: 'lg:opacity-100',
                },
                xl: {
                    0: 'xl:opacity-0',
                    10: 'xl:opacity-10',
                    20: 'xl:opacity-20',
                    30: 'xl:opacity-30',
                    40: 'xl:opacity-40',
                    50: 'xl:opacity-50',
                    60: 'xl:opacity-60',
                    70: 'xl:opacity-70',
                    80: 'xl:opacity-80',
                    90: 'xl:opacity-90',
                    100: 'xl:opacity-100',
                },
                '2xl': {
                    0: '2xl:opacity-0',
                    10: '2xl:opacity-10',
                    20: '2xl:opacity-20',
                    30: '2xl:opacity-30',
                    40: '2xl:opacity-40',
                    50: '2xl:opacity-50',
                    60: '2xl:opacity-60',
                    70: '2xl:opacity-70',
                    80: '2xl:opacity-80',
                    90: '2xl:opacity-90',
                    100: '2xl:opacity-100',
                },
            },
        });
        return opacityClasses({
            base: opacity.base,
            sm: opacity.sm,
            md: opacity.md,
            lg: opacity.lg,
            xl: opacity.xl,
            '2xl': opacity['2xl'],
        });
    }

    const opacityClasses = cva('', {
        variants: {
            opacity: {
                0: 'opacity-0',
                10: 'opacity-10',
                20: 'opacity-20',
                30: 'opacity-30',
                40: 'opacity-40',
                50: 'opacity-50',
                60: 'opacity-60',
                70: 'opacity-70',
                80: 'opacity-80',
                90: 'opacity-90',
                100: 'opacity-100',
            },
        },
    });
    return opacityClasses({
        opacity,
    });
}
