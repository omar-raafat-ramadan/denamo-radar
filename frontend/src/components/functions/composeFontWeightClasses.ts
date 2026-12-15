import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { FontWeight } from '../types/FontWeight';

export function composeFontWeightClasses(weight: Adaptive<FontWeight>): string {
    if (typeof weight === 'object') {
        const fontWeightClass = cva('', {
            variants: {
                base: {
                    thin: 'font-thin',
                    extralight: 'font-extralight',
                    light: 'font-light',
                    normal: 'font-normal',
                    medium: 'font-medium',
                    semibold: 'font-semibold',
                    bold: 'font-bold',
                    extrabold: 'font-extrabold',
                    black: 'font-black',
                },
                sm: {
                    thin: 'sm:font-thin',
                    extralight: 'sm:font-extralight',
                    light: 'sm:font-light',
                    normal: 'sm:font-normal',
                    medium: 'sm:font-medium',
                    semibold: 'sm:font-semibold',
                    bold: 'sm:font-bold',
                    extrabold: 'sm:font-extrabold',
                    black: 'sm:font-black',
                },
                md: {
                    thin: 'md:font-thin',
                    extralight: 'md:font-extralight',
                    light: 'md:font-light',
                    normal: 'md:font-normal',
                    medium: 'md:font-medium',
                    semibold: 'md:font-semibold',
                    bold: 'md:font-bold',
                    extrabold: 'md:font-extrabold',
                    black: 'md:font-black',
                },
                lg: {
                    thin: 'lg:font-thin',
                    extralight: 'lg:font-extralight',
                    light: 'lg:font-light',
                    normal: 'lg:font-normal',
                    medium: 'lg:font-medium',
                    semibold: 'lg:font-semibold',
                    bold: 'lg:font-bold',
                    extrabold: 'lg:font-extrabold',
                    black: 'lg:font-black',
                },
                xl: {
                    thin: 'xl:font-thin',
                    extralight: 'xl:font-extralight',
                    light: 'xl:font-light',
                    normal: 'xl:font-normal',
                    medium: 'xl:font-medium',
                    semibold: 'xl:font-semibold',
                    bold: 'xl:font-bold',
                    extrabold: 'xl:font-extrabold',
                    black: 'xl:font-black',
                },
                '2xl': {
                    thin: '2xl:font-thin',
                    extralight: '2xl:font-extralight',
                    light: '2xl:font-light',
                    normal: '2xl:font-normal',
                    medium: '2xl:font-medium',
                    semibold: '2xl:font-semibold',
                    bold: '2xl:font-bold',
                    extrabold: '2xl:font-extrabold',
                    black: '2xl:font-black',
                },
            },
        });

        return fontWeightClass({
            base: weight.base,
            sm: weight.sm,
            md: weight.md,
            lg: weight.lg,
            xl: weight.xl,
            '2xl': weight['2xl'],
        });
    }

    const fontWeightClass = cva('', {
        variants: {
            fontWeight: {
                thin: 'font-thin',
                extralight: 'font-extralight',
                light: 'font-light',
                normal: 'font-normal',
                medium: 'font-medium',
                semibold: 'font-semibold',
                bold: 'font-bold',
                extrabold: 'font-extrabold',
                black: 'font-black',
            },
        },
    });

    return fontWeightClass({ fontWeight: weight });
}
