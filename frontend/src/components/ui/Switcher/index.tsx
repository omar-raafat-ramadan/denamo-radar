'use client';

import * as React from 'react';
import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import HStack from '@/components/layout/HStack';
import { cn } from '@/components/utils';

import Text from '../Text';

import SwitcherRoot from './components/SwitcherRoot';
import type { SwitcherProps } from './types/SwitcherProps';

export default function Switcher({
    title,
    titleSize,
    titleColor,
    titleWeight,
    subtitle,
    subtitleSize,
    subtitleColor,
    subtitleWeight,
    testId = testIds.switcher.base,
    className,
    ...props
}: SwitcherProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <HStack testId={testId} gap={4} justify="start" className={cn(className)} width="auto">
            {/*SwitcherRoot (base)*/}
            <SwitcherRoot {...props} />

            {/*SwitcherLabel (title and subtitle)*/}
            <div>
                {title && (
                    <Text testId={testIds.switcher.title} size={titleSize} color={titleColor} weight={titleWeight}>
                        {title}
                    </Text>
                )}

                {subtitle && (
                    <Text testId={testIds.switcher.subtitle} size={subtitleSize} color={subtitleColor} weight={subtitleWeight}>
                        {subtitle}
                    </Text>
                )}
            </div>
        </HStack>
    );
}

