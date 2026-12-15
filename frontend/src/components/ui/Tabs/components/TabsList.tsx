import type { JSX } from 'react';

import { TabsList as TabsListPrimitive } from '@radix-ui/react-tabs';

import { testIds } from '@/components/constants/testIds';
import { composeAlignItemsClasses } from '@/components/functions/composeAlignItemsClasses';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeJustifyClasses } from '@/components/functions/composeJustifyClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { AlignItems } from '@/components/types/AlignItems';
import type { Color } from '@/components/types/Color';
import type { Justify } from '@/components/types/Justify';
import type { Radius } from '@/components/types/Radius';
import { cn } from '@/components/utils';

export type TabsListProps = React.ComponentProps<typeof TabsListPrimitive> & {
    backgroundColor?: Adaptive<Color>;
    alignItems?: Adaptive<AlignItems>;
    justifyContent?: Adaptive<Justify>;
    textColor?: Adaptive<Color>;
    radius?: Adaptive<Radius>;
    testId?: string;
};

export default function TabsList({
    backgroundColor,
    alignItems,
    justifyContent,
    textColor,
    radius,
    testId = testIds.tabs.list,
    ...props
}: TabsListProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Variables
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'bg-muted text-muted-foreground inline-flex h-12 items-center justify-center py-[5px]';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <TabsListPrimitive
            data-testid={testId}
            data-slot="tabs-list"
            {...props}
            className={cn(
                baseClasses,
                backgroundColor && composeBackgroundColorClasses(backgroundColor),
                alignItems && composeAlignItemsClasses(alignItems),
                justifyContent && composeJustifyClasses(justifyContent),
                radius && composeRadiusClasses(radius),
                textColor && composeFontColorClasses(textColor)
            )}
        />
    );
}
