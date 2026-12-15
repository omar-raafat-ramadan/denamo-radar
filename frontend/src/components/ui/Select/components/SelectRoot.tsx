import type { ComponentProps, JSX } from 'react';

import { Root } from '@radix-ui/react-select';

import { testIds } from '@/components/constants/testIds';

export type SelectRootProps = ComponentProps<typeof Root>;

export default function SelectRoot({ ...props }: SelectRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <Root data-slot="select" data-testid={testIds.select.root} {...props} />;
}
