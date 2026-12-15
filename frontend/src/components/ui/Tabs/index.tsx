import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';

import Icon from '../Icon';
import Text from '../Text';

import TabsContent from './components/TabsContent';
import TabsList from './components/TabsList';
import TabsRoot from './components/TabsRoot';
import TabsTrigger from './components/TabsTrigger';
import type { TabContent } from './types/TabContent';
import type { TabItem } from './types/TabItem';

export type TabsProps = {
    tabs: TabItem[];
    content: TabContent[];
    backgroundColor?: Adaptive<Color>;
    defaultTab?: string;
    orientation?: 'horizontal' | 'vertical';
};

export default function Tabs({ tabs, backgroundColor, defaultTab, orientation = 'vertical', content }: TabsProps): JSX.Element {
    return (
        <TabsRoot defaultValue={defaultTab} orientation={orientation}>
            <TabsList backgroundColor={backgroundColor}>
                {tabs.map((tab) => (
                    <TabsTrigger
                        key={tab.id}
                        value={tab.id}
                        disabled={tab.isDisabled}
                        backgroundColor={tab.backgroundColor}
                        activeBackgroundColor={tab.activeBackgroundColor}
                        radius={tab.radius}
                        borderWidth={tab.borderWidth}
                        opacity={tab.opacity}
                        activeOpacity={tab.activeOpacity}
                        textColor={tab.textColor}
                        activeTextColor={tab.activeTextColor}
                        testId={`${testIds.tabs.trigger}_${tab.id}`}
                    >
                        {tab.icon && <Icon icon={tab.icon} size={tab.iconSize} color={tab.iconColor} />}
                        <Text size={tab.textSize} weight={tab.textWeight} color={tab.textColor}>
                            {tab.title}
                        </Text>
                    </TabsTrigger>
                ))}
            </TabsList>
            {content.map((content) => (
                <TabsContent key={content.id} value={content.id} testId={`${testIds.tabs.content}_${content.id}`}>
                    {content.content}
                </TabsContent>
            ))}
        </TabsRoot>
    );
}
