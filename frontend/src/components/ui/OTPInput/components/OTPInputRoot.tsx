import type { ComponentProps, JSX } from 'react';

import { OTPInput } from 'input-otp';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type OTPInputRootProps = ComponentProps<typeof OTPInput> & {
    containerClassName?: string;
};

export default function OTPInputRoot({ className, containerClassName, ...props }: OTPInputRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex items-center gap-2 has-disabled:opacity-50';
    const disabledClasses = 'disabled:cursor-not-allowed';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <OTPInput
            data-slot="input-otp"
            data-testid={testIds.otpInput.root}
            containerClassName={cn(baseClasses, containerClassName)}
            className={cn(disabledClasses, className)}
            {...props}
        />
    );
}
