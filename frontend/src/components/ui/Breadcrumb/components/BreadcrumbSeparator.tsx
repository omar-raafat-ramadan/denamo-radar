import type { ComponentProps, JSX } from 'react';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import { cn } from '@/components/utils';
import appIcons from '@/constants/appIcons';

import Icon from '../../Icon';

export type BreadcrumbSeparatorProps = ComponentProps<'li'> & {
    separatorColor?: Adaptive<Color>;
    className?: string;
};

export default function BreadcrumbSeparator({ children, separatorColor =componentsConfig.breadcrumb.separatorColor, className, ...props }: BreadcrumbSeparatorProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = '[&>svg]:size-3.5';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <li
            data-slot="breadcrumb-separator"
            data-testid={testIds.breadcrumb.separator}
            role="presentation"
            aria-hidden="true"
            className={cn(baseClasses, className)}
            {...props}
        >
            {children ?? <Icon icon={appIcons.chevronRight} className="rtl:rotate-180" color={separatorColor} />}
        </li>
    );
}
