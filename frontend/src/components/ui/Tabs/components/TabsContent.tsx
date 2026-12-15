import type { JSX } from 'react';

import { TabsContent as TabsContentPrimitive } from '@radix-ui/react-tabs';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';

export type TabsContentProps = React.ComponentProps<typeof TabsContentPrimitive> & {
    className?: string;
    testId?: string;
};

export default function TabsContent({ className, testId = testIds.tabs.content, ...props }: TabsContentProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Variables
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'flex-1 outline-none';
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <TabsContentPrimitive data-testid={testId} data-slot="tabs-content" {...props} className={cn(baseClasses, className)} />;
}
