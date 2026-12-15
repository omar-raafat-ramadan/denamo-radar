import type { ComponentProps, JSX } from 'react';

import { Item, ItemIndicator, ItemText } from '@radix-ui/react-select';
import { CheckIcon } from 'lucide-react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type SelectItemProps = ComponentProps<typeof Item>;

export default function SelectItem({ className, children, ...props }: SelectItemProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'focus:bg-accent focus:text-accent-foreground [&_svg:not([class*=\'text-\'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Item data-slot="select-item" data-testid={testIds.select.item} className={cn(baseClasses, className)} {...props}>
            <span className="absolute right-2 flex size-3.5 items-center justify-center">
                <ItemIndicator>
                    <CheckIcon className="size-4" />
                </ItemIndicator>
            </span>
            <ItemText>{children}</ItemText>
        </Item>
    );
}
