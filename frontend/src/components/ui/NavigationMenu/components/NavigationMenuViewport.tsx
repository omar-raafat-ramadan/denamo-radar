import type { ComponentProps, JSX } from 'react';

import { Viewport } from '@radix-ui/react-navigation-menu';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type NavigationMenuViewportProps = ComponentProps<typeof Viewport> & {
    containerClassName?: string;
    className?: string;
};

export default function NavigationMenuViewport({ containerClassName, className, ...props }: NavigationMenuViewportProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const containerBaseClasses = 'absolute top-full left-0 isolate z-50 flex justify-center';
    const viewportBaseClasses =
        'origin-top-center bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border shadow md:w-[var(--radix-navigation-menu-viewport-width)]';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------

    return (
        <div className={cn(containerBaseClasses, containerClassName)}>
            <Viewport
                data-slot="navigation-menu-viewport"
                data-testid={testIds.navigationMenu.viewport}
                className={cn(viewportBaseClasses, className)}
                {...props}
            />
        </div>
    );
}
