import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { Display } from '../types/Display';

export function composeDisplayClasses(display: Adaptive<Display>): string {
    if (typeof display === 'object') {
        const displayClass = cva('', {
            variants: {
                base: {
                    none: 'none',
                    inline: 'inline',
                    block: 'block',
                    'inline-block': 'inline-block',
                    flex: 'flex',
                },
                sm: {
                    none: 'sm:none',
                    inline: 'sm:inline',
                    block: 'sm:block',
                    'inline-block': 'sm:inline-block',
                    flex: 'sm:flex',
                },
                md: {
                    none: 'md:none',
                    inline: 'md:inline',
                    block: 'md:block',
                    'inline-block': 'md:inline-block',
                    flex: 'md:flex',
                },
                lg: {
                    none: 'lg:none',
                    inline: 'lg:inline',
                    block: 'lg:block',
                    'inline-block': 'lg:inline-block',
                    flex: 'lg:flex',
                },
                xl: {
                    none: 'xl:none',
                    inline: 'xl:inline',
                    block: 'xl:block',
                    'inline-block': 'xl:inline-block',
                    flex: 'xl:flex',
                },
                '2xl': {
                    none: '2xl:none',
                    inline: '2xl:inline',
                    block: '2xl:block',
                    'inline-block': '2xl:inline-block',
                    flex: '2xl:flex',
                },
            },
        });

        return displayClass({
            base: display.base,
            sm: display.sm,
            md: display.md,
            lg: display.lg,
            xl: display.xl,
            '2xl': display['2xl'],
        });
    }

    const displayClass = cva('', {
        variants: {
            display: {
                none: 'none',
                inline: 'inline',
                block: 'block',
                'inline-block': 'inline-block',
                flex: 'flex',
            },
        },
    });

    return displayClass({ display });
}
