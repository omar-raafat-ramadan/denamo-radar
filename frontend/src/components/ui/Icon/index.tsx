import type { JSX } from 'react';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeSizeClasses } from '@/components/functions/composeSizeClasses';
import { cn } from '@/components/utils';

import { composeActiveFontColorClasses } from '../Tabs/functions/composeActiveFontColorClasses';

import type { IconProps } from './types/IconProps';

export default function Icon({
    icon: Icon,
    size = componentsConfig.icon.size,
    color = componentsConfig.icon.color,
    dynamicColor,
    role = 'presentation',
    activeColor,
    className,
    testId = testIds.icon.base,
}: IconProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Icon
            data-testid={testId}
            className={cn(
                className,
                composeSizeClasses(size),
                composeFontColorClasses(color),
                activeColor && composeActiveFontColorClasses(activeColor)
            )}
            style={{ color: dynamicColor }}
            role={role}
        />
    );
}
