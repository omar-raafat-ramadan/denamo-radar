import { cva } from 'class-variance-authority';

import type { Adaptive } from '@/components/types/Adaptive';
import type { Opacity } from '@/components/types/Opacity';

export function composeActiveOpacityClasses(opacity: Adaptive<Opacity>): string {
    if (typeof opacity === 'object') {
        const opacityClasses = cva('', {
            variants: {
                base: {
                    0: 'data-[state=active]:opacity-0',
                    10: 'data-[state=active]:opacity-10',
                    20: 'data-[state=active]:opacity-20',
                    30: 'data-[state=active]:opacity-30',
                    40: 'data-[state=active]:opacity-40',
                    50: 'data-[state=active]:opacity-50',
                    60: 'data-[state=active]:opacity-60',
                    70: 'data-[state=active]:opacity-70',
                    80: 'data-[state=active]:opacity-80',
                    90: 'data-[state=active]:opacity-90',
                    100: 'data-[state=active]:opacity-100',
                },
                sm: {
                    0: 'data-[state=active]:sm:opacity-0',
                    10: 'data-[state=active]:sm:opacity-10',
                    20: 'data-[state=active]:sm:opacity-20',
                    30: 'data-[state=active]:sm:opacity-30',
                    40: 'data-[state=active]:sm:opacity-40',
                    50: 'data-[state=active]:sm:opacity-50',
                    60: 'data-[state=active]:sm:opacity-60',
                    70: 'data-[state=active]:sm:opacity-70',
                    80: 'data-[state=active]:sm:opacity-80',
                    90: 'data-[state=active]:sm:opacity-90',
                    100: 'data-[state=active]:sm:opacity-100',
                },
                md: {
                    0: 'data-[state=active]:md:opacity-0',
                    10: 'data-[state=active]:md:opacity-10',
                    20: 'data-[state=active]:md:opacity-20',
                    30: 'data-[state=active]:md:opacity-30',
                    40: 'data-[state=active]:md:opacity-40',
                    50: 'data-[state=active]:md:opacity-50',
                    60: 'data-[state=active]:md:opacity-60',
                    70: 'data-[state=active]:md:opacity-70',
                    80: 'data-[state=active]:md:opacity-80',
                    90: 'data-[state=active]:md:opacity-90',
                    100: 'data-[state=active]:md:opacity-100',
                },
                lg: {
                    0: 'data-[state=active]:lg:opacity-0',
                    10: 'data-[state=active]:lg:opacity-10',
                    20: 'data-[state=active]:lg:opacity-20',
                    30: 'data-[state=active]:lg:opacity-30',
                    40: 'data-[state=active]:lg:opacity-40',
                    50: 'data-[state=active]:lg:opacity-50',
                    60: 'data-[state=active]:lg:opacity-60',
                    70: 'data-[state=active]:lg:opacity-70',
                    80: 'data-[state=active]:lg:opacity-80',
                    90: 'data-[state=active]:lg:opacity-90',
                    100: 'data-[state=active]:lg:opacity-100',
                },
                xl: {
                    0: 'data-[state=active]:xl:opacity-0',
                    10: 'data-[state=active]:xl:opacity-10',
                    20: 'data-[state=active]:xl:opacity-20',
                    30: 'data-[state=active]:xl:opacity-30',
                    40: 'data-[state=active]:xl:opacity-40',
                    50: 'data-[state=active]:xl:opacity-50',
                    60: 'data-[state=active]:xl:opacity-60',
                    70: 'data-[state=active]:xl:opacity-70',
                    80: 'data-[state=active]:xl:opacity-80',
                    90: 'data-[state=active]:xl:opacity-90',
                    100: 'data-[state=active]:xl:opacity-100',
                },
                '2xl': {
                    0: 'data-[state=active]:2xl:opacity-0',
                    10: 'data-[state=active]:2xl:opacity-10',
                    20: 'data-[state=active]:2xl:opacity-20',
                    30: 'data-[state=active]:2xl:opacity-30',
                    40: 'data-[state=active]:2xl:opacity-40',
                    50: 'data-[state=active]:2xl:opacity-50',
                    60: 'data-[state=active]:2xl:opacity-60',
                    70: 'data-[state=active]:2xl:opacity-70',
                    80: 'data-[state=active]:2xl:opacity-80',
                    90: 'data-[state=active]:2xl:opacity-90',
                    100: 'data-[state=active]:2xl:opacity-100',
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
                0: 'data-[state=active]:opacity-0',
                10: 'data-[state=active]:opacity-10',
                20: 'data-[state=active]:opacity-20',
                30: 'data-[state=active]:opacity-30',
                40: 'data-[state=active]:opacity-40',
                50: 'data-[state=active]:opacity-50',
                60: 'data-[state=active]:opacity-60',
                70: 'data-[state=active]:opacity-70',
                80: 'data-[state=active]:opacity-80',
                90: 'data-[state=active]:opacity-90',
                100: 'data-[state=active]:opacity-100',
            },
        },
    });
    return opacityClasses({
        opacity,
    });
}
