import type { ComponentProps, JSX } from 'react';

import { Trigger } from '@radix-ui/react-navigation-menu';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';
import appIcons from '@/constants/appIcons';

import Icon from '../../Icon';

export type NavigationMenuTriggerProps = ComponentProps<typeof Trigger> & {
    className?: string;
};

export default function NavigationMenuTrigger({ className, children, ...props }: NavigationMenuTriggerProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=open]:hover:bg-accent data-[state=open]:text-accent-foreground data-[state=open]:focus:bg-accent data-[state=open]:bg-accent/50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1';

    const iconClasses = 'relative top-[1px] ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Trigger
            data-slot="navigation-menu-trigger"
            data-testid={testIds.navigationMenu.trigger}
            className={cn(baseClasses, className)}
            {...props}
        >
            {children}
            <Icon icon={appIcons.chevronDown} className={iconClasses} aria-hidden="true" />
        </Trigger>
    );
}
