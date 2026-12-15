import type { JSX } from 'react';

export default function PaginationItem({ ...props }: React.ComponentProps<'li'>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <li data-slot="pagination-item" {...props} />;
}
