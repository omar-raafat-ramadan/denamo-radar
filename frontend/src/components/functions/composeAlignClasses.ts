import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { Align } from '../types/Align';

export function composeAlignClasses(align: Adaptive<Align>): string {
    if (typeof align === 'object') {
        const alignClass = cva('', {
            variants: {
                base: {
                    start: 'align-start',
                    center: 'align-center',
                    end: 'align-end',
                },
                sm: {
                    start: 'sm:align-start',
                    center: 'sm:align-center',
                    end: 'sm:align-end',
                },
                md: {
                    start: 'md:align-start',
                    center: 'md:align-center',
                    end: 'md:align-end',
                },
                lg: {
                    start: 'lg:align-start',
                    center: 'lg:align-center',
                    end: 'lg:align-end',
                },
                xl: {
                    start: 'xl:align-start',
                    center: 'xl:align-center',
                    end: 'xl:align-end',
                },
                '2xl': {
                    start: '2xl:align-start',
                    center: '2xl:align-center',
                    end: '2xl:align-end',
                },
            },
        });

        return alignClass({
            base: align.base,
            sm: align.sm,
            md: align.md,
            lg: align.lg,
            xl: align.xl,
            '2xl': align['2xl'],
        });
    }

    const alignClass = cva('', {
        variants: {
            align: {
                start: 'align-start',
                center: 'align-center',
                end: 'align-end',
            },
        },
    });

    return alignClass({ align });
}
