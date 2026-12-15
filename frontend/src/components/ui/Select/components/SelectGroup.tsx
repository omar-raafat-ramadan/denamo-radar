import type { ComponentProps, JSX } from 'react';

import { Group } from '@radix-ui/react-select';

import { testIds } from '@/components/constants/testIds';

export type SelectGroupProps = ComponentProps<typeof Group>;

export default function SelectGroup({ ...props }: SelectGroupProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <Group data-slot="select-group" data-testid={testIds.select.group} {...props} />;
}
