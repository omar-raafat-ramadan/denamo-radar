import type { JSX } from 'react';

import { Tabs as TabsPrimitive } from '@radix-ui/react-tabs';

import { testIds } from '@/components/constants/testIds';
import { composeGapSizeClasses } from '@/components/functions/composeGapSizeClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import { cn } from '@/components/utils';

export type TabsRootProps = React.ComponentProps<typeof TabsPrimitive> & {
    orientation?: 'horizontal' | 'vertical';
    gap?: Adaptive<number>;
    testId?: string;
};

export default function TabsRoot({ orientation, gap, testId = testIds.tabs.root, ...props }: TabsRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Variables
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex gap-2';
    const orientationClasses = orientation === 'horizontal' ? 'flex-row' : 'flex-col';
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <TabsPrimitive
            data-testid={testId}
            data-slot="tabs"
            {...props}
            className={cn(baseClasses, orientationClasses, gap && composeGapSizeClasses(gap))}
        >
            {props.children}
        </TabsPrimitive>
    );
}
