import type { ComponentProps, JSX } from 'react';

import { Link } from '@radix-ui/react-navigation-menu';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type NavigationMenuLinkProps = ComponentProps<typeof Link> & {
    className?: string;
};

export default function NavigationMenuLink({ className, ...props }: NavigationMenuLinkProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'data-[active=true]:focus:bg-accent data-[active=true]:hover:bg-accent data-[active=true]:bg-accent/50 data-[active=true]:text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-ring/50 [&_svg:not([class*=\'text-\'])]:text-muted-foreground flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none focus-visible:ring-[3px] focus-visible:outline-1 [&_svg:not([class*=\'size-\'])]:size-4';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Link
            data-slot="navigation-menu-link"
            data-testid={testIds.navigationMenu.link}
            className={cn(baseClasses, className)}
            {...props}
        />
    );
}
