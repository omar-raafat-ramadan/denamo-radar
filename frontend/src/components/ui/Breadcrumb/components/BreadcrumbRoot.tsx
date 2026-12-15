import type { ComponentProps, JSX } from 'react';

import { testIds } from '@/components/constants/testIds';

export type BreadcrumbRootProps = ComponentProps<'nav'>;

export default function BreadcrumbRoot({ ...props }: BreadcrumbRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <nav data-testid={testIds.breadcrumb.root} aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}
