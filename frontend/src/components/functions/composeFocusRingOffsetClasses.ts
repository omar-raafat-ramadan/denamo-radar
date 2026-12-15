import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { FocusRingOffset } from '../types/FocusRingOffset';

export function composeFocusRingOffsetClasses(focusRingOffset: Adaptive<FocusRingOffset>): string {
    if (typeof focusRingOffset === 'object') {
        const focusRingOffsetClass = cva('', {
            variants: {
                base: {
                    none: 'focus:ring-offset-0',
                    '1': 'focus:ring-offset-1',
                    '2': 'focus:ring-offset-2',
                    '4': 'focus:ring-offset-4',
                    '8': 'focus:ring-offset-8',
                },
                sm: {
                    none: 'sm:focus:ring-offset-0',
                    '1': 'sm:focus:ring-offset-1',
                    '2': 'sm:focus:ring-offset-2',
                    '4': 'sm:focus:ring-offset-4',
                    '8': 'sm:focus:ring-offset-8',
                },
                md: {
                    none: 'md:focus:ring-offset-0',
                    '1': 'md:focus:ring-offset-1',
                    '2': 'md:focus:ring-offset-2',
                    '4': 'md:focus:ring-offset-4',
                    '8': 'md:focus:ring-offset-8',
                },
                lg: {
                    none: 'lg:focus:ring-offset-0',
                    '1': 'lg:focus:ring-offset-1',
                    '2': 'lg:focus:ring-offset-2',
                    '4': 'lg:focus:ring-offset-4',
                    '8': 'lg:focus:ring-offset-8',
                },
                xl: {
                    none: 'xl:focus:ring-offset-0',
                    '1': 'xl:focus:ring-offset-1',
                    '2': 'xl:focus:ring-offset-2',
                    '4': 'xl:focus:ring-offset-4',
                    '8': 'xl:focus:ring-offset-8',
                },
                '2xl': {
                    none: '2xl:focus:ring-offset-0',
                    '1': '2xl:focus:ring-offset-1',
                    '2': '2xl:focus:ring-offset-2',
                    '4': '2xl:focus:ring-offset-4',
                    '8': '2xl:focus:ring-offset-8',
                },
            },
        });

        return focusRingOffsetClass({
            base: focusRingOffset.base,
            sm: focusRingOffset.sm,
            md: focusRingOffset.md,
            lg: focusRingOffset.lg,
            xl: focusRingOffset.xl,
            '2xl': focusRingOffset['2xl'],
        });
    }

    const focusRingOffsetClass = cva('', {
        variants: {
            focusRingOffset: {
                none: 'focus:ring-offset-0',
                '1': 'focus:ring-offset-1',
                '2': 'focus:ring-offset-2',
                '4': 'focus:ring-offset-4',
                '8': 'focus:ring-offset-8',
            },
        },
    });

    return focusRingOffsetClass({ focusRingOffset });
}
