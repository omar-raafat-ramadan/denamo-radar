import type { ComponentProps, JSX } from 'react';

import { LockIcon } from 'lucide-react';

import { cn } from '@/components/utils';

import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip';

export type TextInputProps = ComponentProps<'input'> & {
    disabledForPermission?: boolean;
    disabledForPermissionTooltip?: string;
};

export default function TextInput({
    className,
    type,
    disabledForPermission = false,
    disabledForPermissionTooltip = 'You do not have permission to edit this field',
    ...props
}: TextInputProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    const inputContent = (
        <div className="relative inline-flex w-full">
            <input
                type={type}
                data-slot="input"
                className={cn(
                    'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
                    'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                    'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
                    disabledForPermission && 'pe-9',
                    className
                )}
                disabled={disabledForPermission ? true : props.disabled}
                {...props}
            />
            {disabledForPermission && (
                <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-3">
                    <LockIcon className="text-muted-foreground size-4" />
                </div>
            )}
        </div>
    );

    if (disabledForPermission) {
        return (
            <Tooltip>
                <TooltipTrigger asChild>
                    <span className="inline-flex w-full">{inputContent}</span>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{disabledForPermissionTooltip}</p>
                </TooltipContent>
            </Tooltip>
        );
    }

    return inputContent;
}
