import { cva } from 'class-variance-authority';

import type { Adaptive } from '@/components/types/Adaptive';
import type { SwitcherSize } from '@/components/ui/Switcher/types/SwitcherSize';

export function composeSwitcherThumbSizeClasses(size: Adaptive<SwitcherSize>): string {
    if (typeof size === 'object') {
        const switcherThumbSizeClass = cva('', {
            variants: {
                base: {
                    xs: 'h-3 w-3 data-[state=checked]:translate-x-4 data-[state=checked]:rtl:-translate-x-4',
                    sm: 'h-4 w-4 data-[state=checked]:translate-x-5 data-[state=checked]:rtl:-translate-x-5',
                    md: 'h-5 w-5 data-[state=checked]:translate-x-6 data-[state=checked]:rtl:-translate-x-6',
                    lg: 'h-6 w-6 data-[state=checked]:translate-x-7 data-[state=checked]:rtl:-translate-x-7',
                    xl: 'h-7 w-7 data-[state=checked]:translate-x-8 data-[state=checked]:rtl:-translate-x-8',
                },
                sm: {
                    xs: 'sm:h-3 sm:w-3 sm:data-[state=checked]:translate-x-4 sm:data-[state=checked]:rtl:-translate-x-4',
                    sm: 'sm:h-4 sm:w-4 sm:data-[state=checked]:translate-x-5 sm:data-[state=checked]:rtl:-translate-x-5',
                    md: 'sm:h-5 sm:w-5 sm:data-[state=checked]:translate-x-6 sm:data-[state=checked]:rtl:-translate-x-6',
                    lg: 'sm:h-6 sm:w-6 sm:data-[state=checked]:translate-x-7 sm:data-[state=checked]:rtl:-translate-x-7',
                    xl: 'sm:h-7 sm:w-7 sm:data-[state=checked]:translate-x-8 sm:data-[state=checked]:rtl:-translate-x-8',
                },
                md: {
                    xs: 'md:h-3 md:w-3 md:data-[state=checked]:translate-x-4 md:data-[state=checked]:rtl:-translate-x-4',
                    sm: 'md:h-4 md:w-4 md:data-[state=checked]:translate-x-5 md:data-[state=checked]:rtl:-translate-x-5',
                    md: 'md:h-5 md:w-5 md:data-[state=checked]:translate-x-6 md:data-[state=checked]:rtl:-translate-x-6',
                    lg: 'md:h-6 md:w-6 md:data-[state=checked]:translate-x-7 md:data-[state=checked]:rtl:-translate-x-7',
                    xl: 'md:h-7 md:w-7 md:data-[state=checked]:translate-x-8 md:data-[state=checked]:rtl:-translate-x-8',
                },
                lg: {
                    xs: 'lg:h-3 lg:w-3 lg:data-[state=checked]:translate-x-4 lg:data-[state=checked]:rtl:-translate-x-4',
                    sm: 'lg:h-4 lg:w-4 lg:data-[state=checked]:translate-x-5 lg:data-[state=checked]:rtl:-translate-x-5',
                    md: 'lg:h-5 lg:w-5 lg:data-[state=checked]:translate-x-6 lg:data-[state=checked]:rtl:-translate-x-6',
                    lg: 'lg:h-6 lg:w-6 lg:data-[state=checked]:translate-x-7 lg:data-[state=checked]:rtl:-translate-x-7',
                    xl: 'lg:h-7 lg:w-7 lg:data-[state=checked]:translate-x-8 lg:data-[state=checked]:rtl:-translate-x-8',
                },
                xl: {
                    xs: 'xl:h-3 xl:w-3 xl:data-[state=checked]:translate-x-4 xl:data-[state=checked]:rtl:-translate-x-4',
                    sm: 'xl:h-4 xl:w-4 xl:data-[state=checked]:translate-x-5 xl:data-[state=checked]:rtl:-translate-x-5',
                    md: 'xl:h-5 xl:w-5 xl:data-[state=checked]:translate-x-6 xl:data-[state=checked]:rtl:-translate-x-6',
                    lg: 'xl:h-6 xl:w-6 xl:data-[state=checked]:translate-x-7 xl:data-[state=checked]:rtl:-translate-x-7',
                    xl: 'xl:h-7 xl:w-7 xl:data-[state=checked]:translate-x-8 xl:data-[state=checked]:rtl:-translate-x-8',
                },
                '2xl': {
                    xs: '2xl:h-3 2xl:w-3 2xl:data-[state=checked]:translate-x-4 2xl:data-[state=checked]:rtl:-translate-x-4',
                    sm: '2xl:h-4 2xl:w-4 2xl:data-[state=checked]:translate-x-5 2xl:data-[state=checked]:rtl:-translate-x-5',
                    md: '2xl:h-5 2xl:w-5 2xl:data-[state=checked]:translate-x-6 2xl:data-[state=checked]:rtl:-translate-x-6',
                    lg: '2xl:h-6 2xl:w-6 2xl:data-[state=checked]:translate-x-7 2xl:data-[state=checked]:rtl:-translate-x-7',
                    xl: '2xl:h-7 2xl:w-7 2xl:data-[state=checked]:translate-x-8 2xl:data-[state=checked]:rtl:-translate-x-8',
                },
            },
        });

        return switcherThumbSizeClass({
            base: size.base,
            sm: size.sm,
            md: size.md,
            lg: size.lg,
            xl: size.xl,
            '2xl': size['2xl'],
        });
    }

    const switcherThumbSizeClass = cva('', {
        variants: {
            size: {
                xs: 'h-3 w-3 data-[state=checked]:translate-x-4 data-[state=checked]:rtl:-translate-x-4',
                sm: 'h-4 w-4 data-[state=checked]:translate-x-5 data-[state=checked]:rtl:-translate-x-5',
                md: 'h-5 w-5 data-[state=checked]:translate-x-6 data-[state=checked]:rtl:-translate-x-6',
                lg: 'h-6 w-6 data-[state=checked]:translate-x-7 data-[state=checked]:rtl:-translate-x-7',
                xl: 'h-7 w-7 data-[state=checked]:translate-x-8 data-[state=checked]:rtl:-translate-x-8',
            },
        },
    });

    return switcherThumbSizeClass({ size });
}
