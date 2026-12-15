import type { JSX } from 'react';

import { Button } from '../../Button';

type PaginationLinkProps = {
    isActive?: boolean;
} & React.ComponentProps<typeof Button> &
    React.ComponentProps<'a'>;

export default function PaginationLink({ className, isActive, ...props }: PaginationLinkProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Button
            aria-current={isActive ? 'page' : undefined}
            data-slot="pagination-link"
            data-active={isActive}
            hoverBackgroundColor="secondary"
            variant={isActive ? 'outline' : 'ghost'}
            className={className}
            {...props}
        />
    );
}
