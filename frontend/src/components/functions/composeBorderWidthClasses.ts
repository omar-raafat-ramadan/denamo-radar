import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { BorderWidth } from '../types/BorderWidth';

export function composeBorderWidthClasses(borderWidth: Adaptive<BorderWidth>): string {
    if (typeof borderWidth === 'object') {
        const borderWidthClasses = cva('', {
            variants: {
                base: {
                    'border-0': 'border-0',
                    border: 'border',
                    'border-2': 'border-2',
                    'border-4': 'border-4',
                    'border-8': 'border-8',
                },
                sm: {
                    'border-0': 'sm:border-0',
                    border: 'sm:border',
                    'border-2': 'sm:border-2',
                    'border-4': 'sm:border-4',
                    'border-8': 'sm:border-8',
                },
                md: {
                    'border-0': 'md:border-0',
                    border: 'md:border',
                    'border-2': 'md:border-2',
                    'border-4': 'md:border-4',
                    'border-8': 'md:border-8',
                },
                lg: {
                    'border-0': 'lg:border-0',
                    border: 'lg:border',
                    'border-2': 'lg:border-2',
                    'border-4': 'lg:border-4',
                    'border-8': 'lg:border-8',
                },
                xl: {
                    'border-0': 'xl:border-0',
                    border: 'xl:border',
                    'border-2': 'xl:border-2',
                    'border-4': 'xl:border-4',
                    'border-8': 'xl:border-8',
                },
                '2xl': {
                    'border-0': '2xl:border-0',
                    border: '2xl:border',
                    'border-2': '2xl:border-2',
                    'border-4': '2xl:border-4',
                    'border-8': '2xl:border-8',
                },
            },
        });
        return borderWidthClasses({
            base: borderWidth.base,
            sm: borderWidth.sm,
            md: borderWidth.md,
            lg: borderWidth.lg,
            xl: borderWidth.xl,
            '2xl': borderWidth['2xl'],
        });
    }
    const borderWidthClasses = cva('', {
        variants: {
            borderWidth: {
                'border-0': 'border-0',
                border: 'border',
                'border-2': 'border-2',
                'border-4': 'border-4',
                'border-8': 'border-8',
            },
        },
    });
    return borderWidthClasses({ borderWidth });
}
