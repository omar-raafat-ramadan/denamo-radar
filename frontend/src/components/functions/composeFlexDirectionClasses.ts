import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { FlexDirection } from '../types/FlexDirection';

export function composeFlexDirectionClasses(flexDirection: Adaptive<FlexDirection>): string {
    if (typeof flexDirection === 'object') {
        const flexDirectionClass = cva('', {
            variants: {
                base: {
                    horizontal: 'flex-row',
                    vertical: 'flex-col',
                    'horizontal-reverse': 'flex-row-reverse',
                    'vertical-reverse': 'flex-col-reverse',
                },
                sm: {
                    horizontal: 'sm:flex-row',
                    vertical: 'sm:flex-col',
                    'horizontal-reverse': 'sm:flex-row-reverse',
                    'vertical-reverse': 'sm:flex-col-reverse',
                },
                md: {
                    horizontal: 'md:flex-row',
                    vertical: 'md:flex-col',
                    'horizontal-reverse': 'md:flex-row-reverse',
                    'vertical-reverse': 'md:flex-col-reverse',
                },
                lg: {
                    horizontal: 'lg:flex-row',
                    vertical: 'lg:flex-col',
                    'horizontal-reverse': 'lg:flex-row-reverse',
                    'vertical-reverse': 'lg:flex-col-reverse',
                },
                xl: {
                    horizontal: 'xl:flex-row',
                    vertical: 'xl:flex-col',
                    'horizontal-reverse': 'xl:flex-row-reverse',
                    'vertical-reverse': 'xl:flex-col-reverse',
                },
                '2xl': {
                    horizontal: '2xl:flex-row',
                    vertical: '2xl:flex-col',
                    'horizontal-reverse': '2xl:flex-row-reverse',
                    'vertical-reverse': '2xl:flex-col-reverse',
                },
            },
        });

        return flexDirectionClass({
            base: flexDirection.base,
            sm: flexDirection.sm,
            md: flexDirection.md,
            lg: flexDirection.lg,
            xl: flexDirection.xl,
            '2xl': flexDirection['2xl'],
        });
    }

    const flexDirectionClass = cva('', {
        variants: {
            flexDirection: {
                horizontal: 'flex-row',
                vertical: 'flex-col',
                'horizontal-reverse': 'flex-row-reverse',
                'vertical-reverse': 'flex-col-reverse',
            },
        },
    });

    return flexDirectionClass({ flexDirection });
}
