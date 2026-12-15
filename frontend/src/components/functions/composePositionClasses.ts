import { cva } from 'class-variance-authority';

import type { Adaptive } from '../types/Adaptive';
import type { Position } from '../types/Position';

export function composePositionClasses(position: Adaptive<Position>): string {
    if (typeof position === 'object') {
        const positionClass = cva('', {
            variants: {
                base: {
                    static: 'static',
                    relative: 'relative',
                    absolute: 'absolute',
                    fixed: 'fixed',
                    sticky: 'sticky',
                },
                sm: {
                    static: 'sm:static',
                    relative: 'sm:relative',
                    absolute: 'sm:absolute',
                    fixed: 'sm:fixed',
                    sticky: 'sm:sticky',
                },
                md: {
                    static: 'md:static',
                    relative: 'md:relative',
                    absolute: 'md:absolute',
                    fixed: 'md:fixed',
                    sticky: 'md:sticky',
                },
                lg: {
                    static: 'lg:static',
                    relative: 'lg:relative',
                    absolute: 'lg:absolute',
                    fixed: 'lg:fixed',
                    sticky: 'lg:sticky',
                },
                xl: {
                    static: 'xl:static',
                    relative: 'xl:relative',
                    absolute: 'xl:absolute',
                    fixed: 'xl:fixed',
                    sticky: 'xl:sticky',
                },
                '2xl': {
                    static: '2xl:static',
                    relative: '2xl:relative',
                    absolute: '2xl:absolute',
                    fixed: '2xl:fixed',
                    sticky: '2xl:sticky',
                },
            },
        });
        return positionClass({
            base: position.base,
            sm: position.sm,
            md: position.md,
            lg: position.lg,
            xl: position.xl,
            '2xl': position['2xl'],
        });
    }

    const positionClass = cva('', {
        variants: {
            position: {
                static: 'static',
                relative: 'relative',
                absolute: 'absolute',
                fixed: 'fixed',
                sticky: 'sticky',
            },
        },
    });
    return positionClass({ position });
}
