import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { Shadow } from '../types/Shadow';

export function composeShadowClasses(shadow: Adaptive<Shadow>): string {
    if (typeof shadow === 'object') {
        const shadowClass = cva('', {
            variants: {
                base: {
                    none: 'shadow-none',
                    xs: 'shadow-xs',
                    sm: 'shadow-sm',
                    md: 'shadow-md',
                    lg: 'shadow-lg',
                    xl: 'shadow-xl',
                    '2xl': 'shadow-2xl',
                },
                sm: {
                    none: 'sm:shadow-none',
                    xs: 'sm:shadow-xs',
                    sm: 'sm:shadow-sm',
                    md: 'sm:shadow-md',
                    lg: 'sm:shadow-lg',
                    xl: 'sm:shadow-xl',
                    '2xl': 'sm:shadow-2xl',
                },
                md: {
                    none: 'md:shadow-none',
                    xs: 'md:shadow-xs',
                    sm: 'md:shadow-sm',
                    md: 'md:shadow-md',
                    lg: 'lg:shadow-lg',
                    xl: 'lg:shadow-xl',
                    '2xl': 'lg:shadow-2xl',
                },
                lg: {
                    none: 'lg:shadow-none',
                    xs: 'lg:shadow-xs',
                    sm: 'lg:shadow-sm',
                    md: 'lg:shadow-md',
                    lg: 'lg:shadow-lg',
                    xl: 'lg:shadow-xl',
                    '2xl': 'lg:shadow-2xl',
                },
                xl: {
                    none: 'xl:shadow-none',
                    xs: 'xl:shadow-xs',
                    sm: 'xl:shadow-sm',
                    md: 'xl:shadow-md',
                    lg: 'xl:shadow-lg',
                    xl: 'xl:shadow-xl',
                    '2xl': 'xl:shadow-2xl',
                },
                '2xl': {
                    none: '2xl:shadow-none',
                    xs: '2xl:shadow-xs',
                    sm: '2xl:shadow-sm',
                    md: '2xl:shadow-md',
                    lg: '2xl:shadow-lg',
                    xl: '2xl:shadow-xl',
                    '2xl': '2xl:shadow-2xl',
                },
            },
        });

        return shadowClass({
            base: shadow.base,
            sm: shadow.sm,
            md: shadow.md,
            lg: shadow.lg,
            xl: shadow.xl,
            '2xl': shadow['2xl'],
        });
    }

    const shadowClass = cva('', {
        variants: {
            shadow: {
                none: 'shadow-none',
                xs: 'shadow-xs',
                sm: 'shadow-sm',
                md: 'shadow-md',
                lg: 'shadow-lg',
                xl: 'shadow-xl',
                '2xl': 'shadow-2xl',
            },
        },
    });

    return shadowClass({ shadow });
}
