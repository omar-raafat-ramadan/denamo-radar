import type { ComponentProps, JSX } from 'react';

import { Value } from '@radix-ui/react-select';

import { testIds } from '@/components/constants/testIds';

export type SelectValueProps = ComponentProps<typeof Value>;

export default function SelectValue({ ...props }: SelectValueProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <Value data-slot="select-value" data-testid={testIds.select.value} {...props} />;
}
