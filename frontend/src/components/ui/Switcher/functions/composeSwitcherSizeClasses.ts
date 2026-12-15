import { cva } from 'class-variance-authority';

import type { Adaptive } from '@/components/types/Adaptive';
import type { SwitcherSize } from '@/components/ui/Switcher/types/SwitcherSize';

export function composeSwitcherSizeClasses(size: Adaptive<SwitcherSize>): string {
    if (typeof size === 'object') {
        const switcherSizeClass = cva('', {
            variants: {
                base: {
                    xs: 'h-4 w-8',
                    sm: 'h-5 w-10',
                    md: 'h-6 w-12',
                    lg: 'h-7 w-14',
                    xl: 'h-8 w-16',
                },
                sm: {
                    xs: 'sm:h-4 sm:w-8',
                    sm: 'sm:h-5 sm:w-10',
                    md: 'sm:h-6 sm:w-12',
                    lg: 'sm:h-7 sm:w-14',
                    xl: 'sm:h-8 sm:w-16',
                },
                md: {
                    xs: 'md:h-4 md:w-8',
                    sm: 'md:h-5 md:w-10',
                    md: 'md:h-6 md:w-12',
                    lg: 'md:h-7 md:w-14',
                    xl: 'md:h-8 md:w-16',
                },
                lg: {
                    xs: 'lg:h-4 lg:w-8',
                    sm: 'lg:h-5 lg:w-10',
                    md: 'lg:h-6 lg:w-12',
                    lg: 'lg:h-7 lg:w-14',
                    xl: 'lg:h-8 lg:w-16',
                },
                xl: {
                    xs: 'xl:h-4 xl:w-8',
                    sm: 'xl:h-5 xl:w-10',
                    md: 'xl:h-6 xl:w-12',
                    lg: 'xl:h-7 xl:w-14',
                    xl: 'xl:h-8 xl:w-16',
                },
                '2xl': {
                    xs: '2xl:h-4 2xl:w-8',
                    sm: '2xl:h-5 2xl:w-10',
                    md: '2xl:h-6 2xl:w-12',
                    lg: '2xl:h-7 2xl:w-14',
                    xl: '2xl:h-8 2xl:w-16',
                },
            },
        });

        return switcherSizeClass({
            base: size.base,
            sm: size.sm,
            md: size.md,
            lg: size.lg,
            xl: size.xl,
            '2xl': size['2xl'],
        });
    }

    const switcherSizeClass = cva('', {
        variants: {
            size: {
                xs: 'h-4 w-8',
                sm: 'h-5 w-10',
                md: 'h-6 w-12',
                lg: 'h-7 w-14',
                xl: 'h-8 w-16',
            },
        },
    });

    return switcherSizeClass({ size });
}
