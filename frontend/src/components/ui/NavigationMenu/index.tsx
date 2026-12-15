import type { JSX } from 'react';

import NavigationMenuContent from './components/NavigationMenuContent';
import NavigationMenuItem from './components/NavigationMenuItem';
import NavigationMenuList from './components/NavigationMenuList';
import NavigationMenuRoot from './components/NavigationMenuRoot';
import NavigationMenuTrigger from './components/NavigationMenuTrigger';
import type { NavigationMenuItem as NavigationMenuItemType } from './types/NavigationMenutItem';

export type NavigationMenuProps = {
    items: NavigationMenuItemType[];
};

export default function NavigationMenu({ items }: NavigationMenuProps): JSX.Element {
    return (
        <NavigationMenuRoot>
            <NavigationMenuList>
                {items.map((item) => (
                    <NavigationMenuItem key={item.id}>
                        <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
                        <NavigationMenuContent>{item.content}</NavigationMenuContent>
                    </NavigationMenuItem>
                ))}
            </NavigationMenuList>
        </NavigationMenuRoot>
    );
}
