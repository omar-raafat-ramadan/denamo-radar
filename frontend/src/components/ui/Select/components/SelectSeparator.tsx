import type { ComponentProps, JSX } from 'react';

import { Separator } from '@radix-ui/react-select';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type SelectSeparatorProps = ComponentProps<typeof Separator>;

export default function SelectSeparator({ className, ...props }: SelectSeparatorProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'bg-border pointer-events-none -mx-1 my-1 h-px';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Separator data-slot="select-separator" data-testid={testIds.select.separator} className={cn(baseClasses, className)} {...props} />
    );
}
