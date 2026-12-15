import type { ComponentProps, JSX } from 'react';

import TextInput from '@/components/ui/TextInput';
import { cn } from '@/components/utils';

export default function InputComponent({ className, ...props }: ComponentProps<'input'>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <TextInput
            className={cn('rounded-e-lg rounded-s-none', className)}
            {...props}
        />
    );
}
