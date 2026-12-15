import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { AlignItems } from '../types/AlignItems';

export function composeAlignItemsClasses(alignItems: Adaptive<AlignItems>): string {
    if (typeof alignItems === 'object') {
        const alignItemsClass = cva('', {
            variants: {
                base: {
                    start: 'items-start',
                    center: 'items-center',
                    end: 'items-end',
                    baseline: 'items-baseline',
                    stretch: 'items-stretch',
                },
                sm: {
                    start: 'sm:items-start',
                    center: 'sm:items-center',
                    end: 'sm:items-end',
                    baseline: 'sm:items-baseline',
                    stretch: 'sm:items-stretch',
                },
                md: {
                    start: 'md:items-start',
                    center: 'md:items-center',
                    end: 'md:items-end',
                    baseline: 'md:items-baseline',
                    stretch: 'md:items-stretch',
                },
                lg: {
                    start: 'lg:items-start',
                    center: 'lg:items-center',
                    end: 'lg:items-end',
                    baseline: 'lg:items-baseline',
                    stretch: 'lg:items-stretch',
                },
                xl: {
                    start: 'xl:items-start',
                    center: 'xl:items-center',
                    end: 'xl:items-end',
                    baseline: 'xl:items-baseline',
                    stretch: 'xl:items-stretch',
                },
                '2xl': {
                    start: '2xl:items-start',
                    center: '2xl:items-center',
                    end: '2xl:items-end',
                    baseline: '2xl:items-baseline',
                    stretch: '2xl:items-stretch',
                },
            },
        });

        return alignItemsClass({
            base: alignItems.base,
            sm: alignItems.sm,
            md: alignItems.md,
            lg: alignItems.lg,
            xl: alignItems.xl,
            '2xl': alignItems['2xl'],
        });
    }

    const alignItemsClass = cva('', {
        variants: {
            alignItems: {
                start: 'items-start',
                center: 'items-center',
                end: 'items-end',
                baseline: 'items-baseline',
                stretch: 'items-stretch',
            },
        },
    });

    return alignItemsClass({ alignItems });
}
