import type { ComponentProps, JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';
import appIcons from '@/constants/appIcons';

import Icon from '../../Icon';

export type BreadcrumbEllipsisProps = ComponentProps<'span'> & {
    className?: string;
};

export default function BreadcrumbEllipsis({ className, ...props }: BreadcrumbEllipsisProps): JSX.Element {
    return (
        <span
            data-slot="breadcrumb-ellipsis"
            role="presentation"
            aria-hidden="true"
            data-testid={testIds.breadcrumb.ellipsis}
            className={cn('flex size-9 items-center justify-center', className)}
            {...props}
        >
            <Icon icon={appIcons.moreHorizontal} className="size-4" />
            <span className="sr-only">More</span>
        </span>
    );
}
