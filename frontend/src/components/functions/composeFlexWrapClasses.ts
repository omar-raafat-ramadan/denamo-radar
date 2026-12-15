import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { FlexWrap } from '../types/FlexWrap';

export function composeFlexWrapClasses(flexWrap: Adaptive<FlexWrap>): string {
    if (typeof flexWrap === 'object') {
        const flexWrapClass = cva('', {
            variants: {
                base: {
                    wrap: 'flex-wrap',
                    nowrap: 'flex-nowrap',
                    reverse: 'flex-wrap-reverse',
                },
                sm: {
                    wrap: 'sm:flex-wrap',
                    nowrap: 'sm:flex-nowrap',
                    reverse: 'sm:flex-wrap-reverse',
                },
                md: {
                    wrap: 'md:flex-wrap',
                    nowrap: 'md:flex-nowrap',
                    reverse: 'md:flex-wrap-reverse',
                },
                lg: {
                    wrap: 'lg:flex-wrap',
                    nowrap: 'lg:flex-nowrap',
                    reverse: 'lg:flex-wrap-reverse',
                },
                xl: {
                    wrap: 'xl:flex-wrap',
                    nowrap: 'xl:flex-nowrap',
                    reverse: 'xl:flex-wrap-reverse',
                },
                '2xl': {
                    wrap: '2xl:flex-wrap',
                    nowrap: '2xl:flex-nowrap',
                    reverse: '2xl:flex-wrap-reverse',
                },
            },
        });

        return flexWrapClass({
            base: flexWrap.base,
            sm: flexWrap.sm,
            md: flexWrap.md,
            lg: flexWrap.lg,
            xl: flexWrap.xl,
            '2xl': flexWrap['2xl'],
        });
    }

    const flexWrapClass = cva('', {
        variants: {
            flexWrap: {
                wrap: 'flex-wrap',
                nowrap: 'flex-nowrap',
                reverse: 'flex-wrap-reverse',
            },
        },
    });

    return flexWrapClass({ flexWrap });
}
