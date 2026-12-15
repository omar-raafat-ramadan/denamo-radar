import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { Overflow } from '../types/Overflow';

export function composeOverflowClasses(overflow: Adaptive<Overflow>): string {
    if (typeof overflow === 'object') {
        const overflowClass = cva('', {
            variants: {
                base: {
                    visible: 'overflow-visible',
                    hidden: 'overflow-hidden',
                    scroll: 'overflow-scroll',
                    auto: 'overflow-auto',
                    clip: 'overflow-clip',
                },
                sm: {
                    visible: 'sm:overflow-visible',
                    hidden: 'sm:overflow-hidden',
                    scroll: 'sm:overflow-scroll',
                    auto: 'sm:overflow-auto',
                    clip: 'sm:overflow-clip',
                },
                md: {
                    visible: 'md:overflow-visible',
                    hidden: 'md:overflow-hidden',
                    scroll: 'md:overflow-scroll',
                    auto: 'md:overflow-auto',
                    clip: 'md:overflow-clip',
                },
                lg: {
                    visible: 'lg:overflow-visible',
                    hidden: 'lg:overflow-hidden',
                    scroll: 'lg:overflow-scroll',
                    auto: 'lg:overflow-auto',
                    clip: 'lg:overflow-clip',
                },
                xl: {
                    visible: 'xl:overflow-visible',
                    hidden: 'xl:overflow-hidden',
                    scroll: 'xl:overflow-scroll',
                    auto: 'xl:overflow-auto',
                    clip: 'xl:overflow-clip',
                },
                '2xl': {
                    visible: '2xl:overflow-visible',
                    hidden: '2xl:overflow-hidden',
                    scroll: '2xl:overflow-scroll',
                    auto: '2xl:overflow-auto',
                    clip: '2xl:overflow-clip',
                },
            },
        });
        return overflowClass({
            base: overflow.base,
            sm: overflow.sm,
            md: overflow.md,
            lg: overflow.lg,
            xl: overflow.xl,
            '2xl': overflow['2xl'],
        });
    }

    const overflowClass = cva('', {
        variants: {
            overflow: {
                visible: 'overflow-visible',
                hidden: 'overflow-hidden',
                scroll: 'overflow-scroll',
                auto: 'overflow-auto',
                clip: 'overflow-clip',
            },
        },
    });
    return overflowClass({ overflow });
}
