import type { JSX } from 'react';

import type { TextProps } from '@/components/ui/Text';
import Text from '@/components/ui/Text';

type PhoneTextProps = Omit<TextProps, 'children'> & {
    phone: string;
};

export default function PhoneText({ phone, ...textProps }: PhoneTextProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Text {...textProps}>
            <span dir="ltr">{phone}</span>
        </Text>
    );
}
