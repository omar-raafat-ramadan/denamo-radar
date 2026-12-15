import type { JSX } from 'react';

import { cn } from '@/components/utils';

export type EmptyDescriptionProps = React.ComponentProps<'p'>;

export default function EmptyDescription({ className, ...props }: EmptyDescriptionProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'text-muted-foreground [&>a:hover]:text-primary text-sm/relaxed [&>a]:underline [&>a]:underline-offset-4';
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div data-slot="empty-description" className={cn(baseClasses, className)} {...props} />;
}
