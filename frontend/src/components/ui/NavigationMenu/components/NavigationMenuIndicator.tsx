import type { ComponentProps, JSX } from 'react';

import { Indicator } from '@radix-ui/react-navigation-menu';

import { cn } from '@/components/utils';

export type NavigationMenuIndicatorProps = ComponentProps<typeof Indicator> & {
    className?: string;
};

export default function NavigationMenuIndicator({ className, ...props }: NavigationMenuIndicatorProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden';

    const indicatorClasses = 'bg-border relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm shadow-md';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Indicator data-slot="navigation-menu-indicator" className={cn(baseClasses, className)} {...props}>
            <div className={indicatorClasses} />
        </Indicator>
    );
}
