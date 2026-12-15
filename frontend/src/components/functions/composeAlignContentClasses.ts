import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { AlignContent } from '../types/AlignContent';

export function composeAlignContentClasses(alignContent: Adaptive<AlignContent>): string {
    if (typeof alignContent === 'object') {
        const alignContentClass = cva('', {
            variants: {
                base: {
                    normal: 'content-normal',
                    start: 'content-start',
                    center: 'content-center',
                    end: 'content-end',
                    baseline: 'content-baseline',
                    stretch: 'content-stretch',
                    between: 'content-between',
                    around: 'content-around',
                    evenly: 'content-evenly',
                },
                sm: {
                    normal: 'sm:content-normal',
                    start: 'sm:content-start',
                    center: 'sm:content-center',
                    end: 'sm:content-end',
                    baseline: 'sm:content-baseline',
                    stretch: 'sm:content-stretch',
                    between: 'sm:content-between',
                    around: 'sm:content-around',
                    evenly: 'sm:content-evenly',
                },
                md: {
                    normal: 'md:content-normal',
                    start: 'md:content-start',
                    center: 'md:content-center',
                    end: 'md:content-end',
                    baseline: 'md:content-baseline',
                    stretch: 'md:content-stretch',
                    between: 'md:content-between',
                    around: 'md:content-around',
                    evenly: 'md:content-evenly',
                },
                lg: {
                    normal: 'lg:content-normal',
                    start: 'lg:content-start',
                    center: 'lg:content-center',
                    end: 'lg:content-end',
                    baseline: 'lg:content-baseline',
                    stretch: 'lg:content-stretch',
                    between: 'lg:content-between',
                    around: 'lg:content-around',
                    evenly: 'lg:content-evenly',
                },
                xl: {
                    normal: 'xl:content-normal',
                    start: 'xl:content-start',
                    center: 'xl:content-center',
                    end: 'xl:content-end',
                    baseline: 'xl:content-baseline',
                    stretch: 'xl:content-stretch',
                    between: 'xl:content-between',
                    around: 'xl:content-around',
                    evenly: 'xl:content-evenly',
                },
                '2xl': {
                    normal: '2xl:content-normal',
                    start: '2xl:content-start',
                    center: '2xl:content-center',
                    end: '2xl:content-end',
                    baseline: '2xl:content-baseline',
                    stretch: '2xl:content-stretch',
                    between: '2xl:content-between',
                    around: '2xl:content-around',
                    evenly: '2xl:content-evenly',
                },
            },
        });

        return alignContentClass({
            base: alignContent.base,
            sm: alignContent.sm,
            md: alignContent.md,
            lg: alignContent.lg,
            xl: alignContent.xl,
            '2xl': alignContent['2xl'],
        });
    }

    const alignContentClass = cva('', {
        variants: {
            alignContent: {
                normal: 'content-normal',
                start: 'content-start',
                center: 'content-center',
                end: 'content-end',
                baseline: 'content-baseline',
                stretch: 'content-stretch',
                between: 'content-between',
                around: 'content-around',
                evenly: 'content-evenly',
            },
        },
    });

    return alignContentClass({ alignContent });
}
