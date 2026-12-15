import type { ComponentProps, JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import appIcons from '@/constants/appIcons';

import Icon from '../../Icon';

export type OTPInputSeparatorProps = ComponentProps<'div'>;

export default function OTPInputSeparator({ ...props }: OTPInputSeparatorProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div data-slot="input-otp-separator" data-testid={testIds.otpInput.separator} role="separator" {...props}>
            <Icon icon={appIcons.minus} />
        </div>
    );
}
