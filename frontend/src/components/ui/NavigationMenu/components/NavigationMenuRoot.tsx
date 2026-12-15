import type { ComponentProps, JSX } from 'react';

import { Root } from '@radix-ui/react-navigation-menu';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

import NavigationMenuViewport from './NavigationMenuViewport';

export type NavigationMenuRootProps = ComponentProps<typeof Root> & {
    viewport?: boolean;
    className?: string;
};

export default function NavigationMenuRoot({ viewport = true, className, children, ...props }: NavigationMenuRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'group/navigation-menu relative flex max-w-max flex-1 items-center justify-center';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Root
            data-slot="navigation-menu"
            data-testid={testIds.navigationMenu.root}
            data-viewport={viewport}
            className={cn(baseClasses, className)}
            {...props}
        >
            {children}
            {viewport && <NavigationMenuViewport />}
        </Root>
    );
}
