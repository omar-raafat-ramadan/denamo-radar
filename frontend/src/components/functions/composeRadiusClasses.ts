import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { Radius } from '../types/Radius';

export function composeRadiusClasses(radius: Adaptive<Radius>): string {
    if (typeof radius === 'object') {
        const radiusClass = cva('', {
            variants: {
                base: {
                    none: 'rounded-none',
                    xs: 'rounded-xs',
                    sm: 'rounded-sm',
                    md: 'rounded-md',
                    lg: 'rounded-lg',
                    xl: 'rounded-xl',
                    '2xl': 'rounded-2xl',
                    '3xl': 'rounded-3xl',
                    '4xl': 'rounded-4xl',
                    full: 'rounded-full',
                },
                sm: {
                    none: 'sm:rounded-none',
                    xs: 'sm:rounded-xs',
                    sm: 'sm:rounded-sm',
                    md: 'sm:rounded-md',
                    lg: 'sm:rounded-lg',
                    xl: 'sm:rounded-xl',
                    '2xl': 'sm:rounded-2xl',
                    '3xl': 'sm:rounded-3xl',
                    '4xl': 'sm:rounded-4xl',
                    full: 'sm:rounded-full',
                },
                md: {
                    none: 'md:rounded-none',
                    xs: 'md:rounded-xs',
                    sm: 'md:rounded-sm',
                    md: 'md:rounded-md',
                    lg: 'md:rounded-lg',
                    xl: 'md:rounded-xl',
                    '2xl': 'md:rounded-2xl',
                    '3xl': 'md:rounded-3xl',
                    '4xl': 'md:rounded-4xl',
                    full: 'md:rounded-full',
                },
                lg: {
                    none: 'lg:rounded-none',
                    xs: 'lg:rounded-xs',
                    sm: 'lg:rounded-sm',
                    md: 'lg:rounded-md',
                    lg: 'lg:rounded-lg',
                    xl: 'lg:rounded-xl',
                    '2xl': 'lg:rounded-2xl',
                    '3xl': 'lg:rounded-3xl',
                    '4xl': 'lg:rounded-4xl',
                    full: 'lg:rounded-full',
                },
                xl: {
                    none: 'xl:rounded-none',
                    xs: 'xl:rounded-xs',
                    sm: 'xl:rounded-sm',
                    md: 'xl:rounded-md',
                    lg: 'xl:rounded-lg',
                    xl: 'xl:rounded-xl',
                    '2xl': 'xl:rounded-2xl',
                    '3xl': 'xl:rounded-3xl',
                    '4xl': 'xl:rounded-4xl',
                    full: 'xl:rounded-full',
                },
                '2xl': {
                    none: '2xl:rounded-none',
                    xs: '2xl:rounded-xs',
                    sm: '2xl:rounded-sm',
                    md: '2xl:rounded-md',
                    lg: '2xl:rounded-lg',
                    xl: '2xl:rounded-xl',
                    '2xl': '2xl:rounded-2xl',
                    '3xl': '2xl:rounded-3xl',
                    '4xl': '2xl:rounded-4xl',
                    full: '2xl:rounded-full',
                },
            },
        });

        return radiusClass({
            base: radius.base,
            sm: radius.sm,
            md: radius.md,
            lg: radius.lg,
            xl: radius.xl,
            '2xl': radius['2xl'],
        });
    }

    const radiusClass = cva('', {
        variants: {
            radius: {
                none: 'rounded-none',
                xs: 'rounded-xs',
                sm: 'rounded-sm',
                md: 'rounded-md',
                lg: 'rounded-lg',
                xl: 'rounded-xl',
                '2xl': 'rounded-2xl',
                '3xl': 'rounded-3xl',
                '4xl': 'rounded-4xl',
                full: 'rounded-full',
            },
        },
    });

    return radiusClass({ radius });
}
