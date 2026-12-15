import type { ComponentProps, JSX } from 'react';

import { Item } from '@radix-ui/react-navigation-menu';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type NavigationMenuItemProps = ComponentProps<typeof Item> & {
    className?: string;
};

export default function NavigationMenuItem({ className, ...props }: NavigationMenuItemProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'relative';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Item
            data-slot="navigation-menu-item"
            data-testid={testIds.navigationMenu.item}
            className={cn(baseClasses, className)}
            {...props}
        />
    );
}
