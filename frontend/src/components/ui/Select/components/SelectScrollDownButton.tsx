import type { ComponentProps, JSX } from 'react';

import { ScrollDownButton } from '@radix-ui/react-select';
import { ChevronDownIcon } from 'lucide-react';

import { cn } from '@/components/utils';

export type SelectScrollDownButtonProps = ComponentProps<typeof ScrollDownButton>;

export default function SelectScrollDownButton({ className, ...props }: SelectScrollDownButtonProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex cursor-default items-center justify-center py-1';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <ScrollDownButton data-slot="select-scroll-down-button" className={cn(baseClasses, className)} {...props}>
            <ChevronDownIcon className="size-4" />
        </ScrollDownButton>
    );
}
