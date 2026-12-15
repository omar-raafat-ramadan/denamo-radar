import type { ComponentProps, JSX } from 'react';

import { Label } from '@radix-ui/react-select';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type SelectLabelProps = ComponentProps<typeof Label>;

export default function SelectLabel({ className, ...props }: SelectLabelProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'text-muted-foreground px-2 py-1.5 text-xs';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <Label data-slot="select-label" data-testid={testIds.select.label} className={cn(baseClasses, className)} {...props} />;
}
