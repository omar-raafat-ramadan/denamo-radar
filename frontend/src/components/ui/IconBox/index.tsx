import type { JSX } from 'react';

import clsx from 'clsx';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBorderColorClasses } from '@/components/functions/composeBorderColorClasses';
import { composeBorderWidthClasses } from '@/components/functions/composeBorderWidthClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeSizeClasses } from '@/components/functions/composeSizeClasses';
import HStack from '@/components/layout/HStack';
import { cn } from '@/components/utils';

import Icon from '../Icon';
import Text from '../Text';

import type { IconBoxProps } from './types/IconBoxProps';

export default function IconBox({
    icon,
    backgroundColor = componentsConfig.iconBox.backgroundColor,
    backgroundOpacity,
    boxSize = componentsConfig.iconBox.boxSize,
    iconSize = componentsConfig.iconBox.iconSize,
    iconColor = componentsConfig.iconBox.iconColor,
    radius = componentsConfig.iconBox.radius,
    shadow = componentsConfig.iconBox.shadow,
    borderWidth = componentsConfig.iconBox.borderWidth,
    borderColor = componentsConfig.iconBox.borderColor,
    iconDynamicColor,
    prefixText,
    suffixText,
    fontSize = componentsConfig.iconBox.fontSize,
    fontWeight = componentsConfig.iconBox.fontWeight,
    fontColor = componentsConfig.iconBox.fontColor,
    padding = componentsConfig.iconBox.padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    gap = componentsConfig.iconBox.gap,
    justify = componentsConfig.iconBox.justify,
    alignItems = componentsConfig.iconBox.alignItems,
    className,
    iconClassName,
    testId = testIds.iconBox.base,
}: IconBoxProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const commonClasses = 'flex items-center justify-center';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <HStack
            justify={justify}
            alignItems={alignItems}
            gap={gap}
            padding={padding}
            sPadding={sPadding}
            ePadding={ePadding}
            tPadding={tPadding}
            bPadding={bPadding}
            hPadding={hPadding}
            vPadding={vPadding}
            testId={testId}
        >
            {prefixText && (
                <Text size={fontSize} weight={fontWeight} color={fontColor}>
                    {prefixText}
                </Text>
            )}
            <div
                data-testid={testIds.iconBox.box}
                className={cn(
                    commonClasses,
                    className,
                    composeSizeClasses(boxSize),
                    composeBackgroundColorClasses(backgroundColor),
                    backgroundOpacity !== undefined && composeOpacityClasses(backgroundOpacity),
                    composeRadiusClasses(radius),
                    composeShadowClasses(shadow),
                    composeBorderWidthClasses(borderWidth),
                    composeBorderColorClasses(borderColor)
                )}
            >
                <Icon
                    testId={testIds.iconBox.icon}
                    icon={icon}
                    size={iconSize}
                    color={iconColor}
                    dynamicColor={iconDynamicColor}
                    className={clsx(iconClassName)}
                />
            </div>
            {suffixText && (
                <Text size={fontSize} weight={fontWeight} color={fontColor}>
                    {suffixText}
                </Text>
            )}
        </HStack>
    );
}
