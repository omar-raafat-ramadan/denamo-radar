import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { BorderBottomWidth } from '../types/BorderBottomWidth';

export function composeBorderBottomWidthClasses(borderBottomWidth: Adaptive<BorderBottomWidth>): string {
    if (typeof borderBottomWidth === 'object') {
        const borderBottomWidthClasses = cva('', {
            variants: {
                base: {
                    'border-b-0': 'border-b-0',
                    'border-b': 'border-b',
                    'border-b-2': 'border-b-2',
                    'border-b-4': 'border-b-4',
                    'border-b-8': 'border-b-8',
                },
                sm: {
                    'border-b-0': 'sm:border-b-0',
                    'border-b': 'sm:border-b',
                    'border-b-2': 'sm:border-b-2',
                    'border-b-4': 'sm:border-b-4',
                    'border-b-8': 'sm:border-b-8',
                },
                md: {
                    'border-b-0': 'md:border-b-0',
                    'border-b': 'md:border-b',
                    'border-b-2': 'md:border-b-2',
                    'border-b-4': 'md:border-b-4',
                    'border-b-8': 'md:border-b-8',
                },
                lg: {
                    'border-b-0': 'lg:border-b-0',
                    'border-b': 'lg:border-b',
                    'border-b-2': 'lg:border-b-2',
                    'border-b-4': 'lg:border-b-4',
                    'border-b-8': 'lg:border-b-8',
                },
                xl: {
                    'border-b-0': 'xl:border-b-0',
                    'border-b': 'xl:border-b',
                    'border-b-2': 'xl:border-b-2',
                    'border-b-4': 'xl:border-b-4',
                    'border-b-8': 'xl:border-b-8',
                },
                '2xl': {
                    'border-b-0': '2xl:border-b-0',
                    'border-b': '2xl:border-b',
                    'border-b-2': '2xl:border-b-2',
                    'border-b-4': '2xl:border-b-4',
                    'border-b-8': '2xl:border-b-8',
                },
            },
        });
        return borderBottomWidthClasses({
            base: borderBottomWidth.base,
            sm: borderBottomWidth.sm,
            md: borderBottomWidth.md,
            lg: borderBottomWidth.lg,
            xl: borderBottomWidth.xl,
            '2xl': borderBottomWidth['2xl'],
        });
    }
    const borderBottomWidthClasses = cva('', {
        variants: {
            borderBottomWidth: {
                'border-b-0': 'border-b-0',
                'border-b': 'border-b',
                'border-b-2': 'border-b-2',
                'border-b-4': 'border-b-4',
                'border-b-8': 'border-b-8',
            },
        },
    });
    return borderBottomWidthClasses({ borderBottomWidth });
}
