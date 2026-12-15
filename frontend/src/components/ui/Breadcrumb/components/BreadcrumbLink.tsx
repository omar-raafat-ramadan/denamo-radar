import type { ComponentProps, JSX } from 'react';

import { Slot } from '@radix-ui/react-slot';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type BreadcrumbLinkProps = ComponentProps<'a'> & {
    asChild?: boolean;
};

export default function BreadcrumbLink({ asChild, className, ...props }: BreadcrumbLinkProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const Comp = asChild ? Slot : 'a';

    const baseClasses = 'hover:text-foreground transition-colors';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <Comp data-slot="breadcrumb-link" data-testid={testIds.breadcrumb.link} className={cn(baseClasses, className)} {...props} />;
}
