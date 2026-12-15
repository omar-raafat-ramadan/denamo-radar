import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { FocusRingSize } from '../types/FocusRingSize';

export function composeFocusRingSizeClasses(focusRingSize: Adaptive<FocusRingSize>): string {
    if (typeof focusRingSize === 'object') {
        const focusRingSizeClass = cva('', {
            variants: {
                base: {
                    none: 'focus:ring-0',
                    '1': 'focus:ring-1',
                    '2': 'focus:ring-2',
                    '4': 'focus:ring-4',
                    '8': 'focus:ring-8',
                },
                sm: {
                    none: 'sm:focus:ring-0',
                    '1': 'sm:focus:ring-1',
                    '2': 'sm:focus:ring-2',
                    '4': 'sm:focus:ring-4',
                    '8': 'sm:focus:ring-8',
                },
                md: {
                    none: 'md:focus:ring-0',
                    '1': 'md:focus:ring-1',
                    '2': 'md:focus:ring-2',
                    '4': 'md:focus:ring-4',
                    '8': 'md:focus:ring-8',
                },
                lg: {
                    none: 'lg:focus:ring-0',
                    '1': 'lg:focus:ring-1',
                    '2': 'lg:focus:ring-2',
                    '4': 'lg:focus:ring-4',
                    '8': 'lg:focus:ring-8',
                },
                xl: {
                    none: 'xl:focus:ring-0',
                    '1': 'xl:focus:ring-1',
                    '2': 'xl:focus:ring-2',
                    '4': 'xl:focus:ring-4',
                    '8': 'xl:focus:ring-8',
                },
                '2xl': {
                    none: '2xl:focus:ring-0',
                    '1': '2xl:focus:ring-1',
                    '2': '2xl:focus:ring-2',
                    '4': '2xl:focus:ring-4',
                    '8': '2xl:focus:ring-8',
                },
            },
        });

        return focusRingSizeClass({
            base: focusRingSize.base,
            sm: focusRingSize.sm,
            md: focusRingSize.md,
            lg: focusRingSize.lg,
            xl: focusRingSize.xl,
            '2xl': focusRingSize['2xl'],
        });
    }

    const focusRingSizeClass = cva('', {
        variants: {
            focusRingSize: {
                none: 'focus:ring-0',
                '1': 'focus:ring-1',
                '2': 'focus:ring-2',
                '4': 'focus:ring-4',
                '8': 'focus:ring-8',
            },
        },
    });

    return focusRingSizeClass({ focusRingSize });
}
