import type { ComponentProps, JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type OTPInputGroupProps = ComponentProps<'div'>;

export default function OTPInputGroup({ className, ...props }: OTPInputGroupProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex items-center';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div data-slot="input-otp-group" data-testid={testIds.otpInput.group} className={cn(baseClasses, className)} {...props} />;
}
