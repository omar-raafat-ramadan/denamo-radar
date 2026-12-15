import type { JSX } from 'react';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import VStack from '@/components/layout/VStack';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';

import Text from '../../Text';

export type StepInfoProps = {
    title: string;
    subtitle?: string;
    titleColor?: Adaptive<Color>;
    titleSize?: Adaptive<FontSize>;
    titleWeight?: Adaptive<FontWeight>;
    subtitleColor?: Adaptive<Color>;
    subtitleSize?: Adaptive<FontSize>;
    subtitleWeight?: Adaptive<FontWeight>;
    className?: string;
    testId?: string;
};

export default function StepInfo({
    title,
    subtitle,
    titleColor = componentsConfig.stepper.info.titleColor,
    titleSize = componentsConfig.stepper.info.titleSize,
    titleWeight = componentsConfig.stepper.info.titleWeight,
    subtitleColor = componentsConfig.stepper.info.subtitleColor,
    subtitleSize = componentsConfig.stepper.info.subtitleSize,
    subtitleWeight = componentsConfig.stepper.info.subtitleWeight,
}: StepInfoProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <VStack className="mt-3 text-center" gap={1} justify="center" alignItems="center">
            {title && (
                <Text color={titleColor} size={titleSize} weight={titleWeight} testId={testIds.stepper.title}>
                    {title}
                </Text>
            )}
            {subtitle && (
                <Text color={subtitleColor} size={subtitleSize} weight={subtitleWeight} testId={testIds.stepper.subtitle}>
                    {subtitle}
                </Text>
            )}
        </VStack>
    );
}
