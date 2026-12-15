import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { Outline } from '../types/Outline';

export function composeOutlineClasses(outlineWidth: Adaptive<Outline>): string {
    if (typeof outlineWidth === 'object') {
        const outlineClass = cva('', {
            variants: {
                base: {
                    '0': 'outline-0',
                    '1': 'outline-1',
                    '2': 'outline-2',
                    '4': 'outline-4',
                    '8': 'outline-8',
                },
                sm: {
                    '0': 'sm:outline-0',
                    '1': 'sm:outline-1',
                    '2': 'sm:outline-2',
                    '4': 'sm:outline-4',
                    '8': 'sm:outline-8',
                },
                md: {
                    '0': 'md:outline-0',
                    '1': 'md:outline-1',
                    '2': 'md:outline-2',
                    '4': 'md:outline-4',
                    '8': 'md:outline-8',
                },
                lg: {
                    '0': 'lg:outline-0',
                    '1': 'lg:outline-1',
                    '2': 'lg:outline-2',
                    '4': 'lg:outline-4',
                    '8': 'lg:outline-8',
                },
                xl: {
                    '0': 'xl:outline-0',
                    '1': 'xl:outline-1',
                    '2': 'xl:outline-2',
                    '4': 'xl:outline-4',
                    '8': 'xl:outline-8',
                },
                '2xl': {
                    '0': '2xl:outline-0',
                    '1': '2xl:outline-1',
                    '2': '2xl:outline-2',
                    '4': '2xl:outline-4',
                    '8': '2xl:outline-8',
                },
            },
        });

        return outlineClass({
            base: outlineWidth.base,
            sm: outlineWidth.sm,
            md: outlineWidth.md,
            lg: outlineWidth.lg,
            xl: outlineWidth.xl,
            '2xl': outlineWidth['2xl'],
        });
    }

    const outlineClass = cva('', {
        variants: {
            outlineWidth: {
                '0': 'outline-0',
                '1': 'outline-1',
                '2': 'outline-2',
                '4': 'outline-4',
                '8': 'outline-8',
            },
        },
    });

    return outlineClass({ outlineWidth });
}
