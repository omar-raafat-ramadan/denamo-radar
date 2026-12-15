import type { ComponentProps, JSX } from 'react';

import { ScrollUpButton } from '@radix-ui/react-select';
import { ChevronUpIcon } from 'lucide-react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type SelectScrollUpButtonProps = ComponentProps<typeof ScrollUpButton>;

export default function SelectScrollUpButton({ className, ...props }: SelectScrollUpButtonProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex cursor-default items-center justify-center py-1';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <ScrollUpButton
            data-slot="select-scroll-up-button"
            data-testid={testIds.select.scrollUpButton}
            className={cn(baseClasses, className)}
            {...props}
        >
            <ChevronUpIcon className="size-4" />
        </ScrollUpButton>
    );
}
