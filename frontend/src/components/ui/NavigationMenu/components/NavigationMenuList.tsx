import type { ComponentProps, JSX } from 'react';

import { List } from '@radix-ui/react-navigation-menu';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type NavigationMenuListProps = ComponentProps<typeof List> & {
    className?: string;
};

export default function NavigationMenuList({ className, ...props }: NavigationMenuListProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'group flex flex-1 list-none items-center justify-center gap-1';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <List
            data-slot="navigation-menu-list"
            data-testid={testIds.navigationMenu.list}
            className={cn(baseClasses, className)}
            {...props}
        />
    );
}
