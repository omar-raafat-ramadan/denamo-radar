import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { Justify } from '../types/Justify';

export function composeJustifyClasses(justify: Adaptive<Justify>): string {
    if (typeof justify === 'object') {
        const justifyClass = cva('', {
            variants: {
                base: {
                    normal: 'justify-normal',
                    start: 'justify-start',
                    center: 'justify-center',
                    end: 'justify-end',
                    between: 'justify-between',
                    around: 'justify-around',
                    evenly: 'justify-evenly',
                    stretch: 'justify-stretch',
                },
                sm: {
                    normal: 'sm:justify-normal',
                    start: 'sm:justify-start',
                    center: 'sm:justify-center',
                    end: 'sm:justify-end',
                    between: 'sm:justify-between',
                    around: 'sm:justify-around',
                    evenly: 'sm:justify-evenly',
                    stretch: 'sm:justify-stretch',
                },
                md: {
                    normal: 'md:justify-normal',
                    start: 'md:justify-start',
                    center: 'md:justify-center',
                    end: 'md:justify-end',
                    between: 'md:justify-between',
                    around: 'md:justify-around',
                    evenly: 'md:justify-evenly',
                    stretch: 'md:justify-stretch',
                },
                lg: {
                    normal: 'lg:justify-normal',
                    start: 'lg:justify-start',
                    center: 'lg:justify-center',
                    end: 'lg:justify-end',
                    between: 'lg:justify-between',
                    around: 'lg:justify-around',
                    evenly: 'lg:justify-evenly',
                    stretch: 'lg:justify-stretch',
                },
                xl: {
                    normal: 'xl:justify-normal',
                    start: 'xl:justify-start',
                    center: 'xl:justify-center',
                    end: 'xl:justify-end',
                    between: 'xl:justify-between',
                    around: 'xl:justify-around',
                    evenly: 'xl:justify-evenly',
                    stretch: 'xl:justify-stretch',
                },
                '2xl': {
                    normal: '2xl:justify-normal',
                    start: '2xl:justify-start',
                    center: '2xl:justify-center',
                    end: '2xl:justify-end',
                    between: '2xl:justify-between',
                    around: '2xl:justify-around',
                    evenly: '2xl:justify-evenly',
                    stretch: '2xl:justify-stretch',
                },
            },
        });

        return justifyClass({
            base: justify.base,
            sm: justify.sm,
            md: justify.md,
            lg: justify.lg,
            xl: justify.xl,
            '2xl': justify['2xl'],
        });
    }

    const justifyClass = cva('', {
        variants: {
            justify: {
                normal: 'justify-normal',
                start: 'justify-start',
                center: 'justify-center',
                end: 'justify-end',
                between: 'justify-between',
                around: 'justify-around',
                evenly: 'justify-evenly',
                stretch: 'justify-stretch',
            },
        },
    });

    return justifyClass({ justify });
}
