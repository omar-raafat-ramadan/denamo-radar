import type { JSX } from 'react';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBorderColorClasses } from '@/components/functions/composeBorderColorClasses';
import { composeBorderWidthClasses } from '@/components/functions/composeBorderWidthClasses';
import { composeBottomPaddingClasses } from '@/components/functions/composeBottomPaddingClasses';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import { composeTopPaddingClasses } from '@/components/functions/composeTopPaddingClasses';
import { composeVerticalPaddingClasses } from '@/components/functions/composeVerticalPaddingClasses';
import HStack from '@/components/layout/HStack';
import { cn } from '@/components/utils';

import Icon from '../Icon';
import { Link } from '../Link';
import Text from '../Text';

import type { InfoBoxProps } from './types/InfoBoxProps';

export default function InfoBox({
    title,
    titleSize = componentsConfig.infoBox.titleSize,
    titleWeight = componentsConfig.infoBox.titleWeight,
    titleColor = componentsConfig.infoBox.titleColor,
    info,
    infoColor = componentsConfig.infoBox.infoColor,
    infoSize = componentsConfig.infoBox.infoSize,
    infoWeight = componentsConfig.infoBox.infoWeight,
    backgroundColor,
    backgroundOpacity,
    borderColor,
    borderWidth,
    borderRadius,
    shadow,
    href,
    children,
    icon,
    iconColor,
    iconSize = componentsConfig.infoBox.iconSize,
    actionsView,
    padding = componentsConfig.infoBox.padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    testId = testIds.infoBox.base,
    className,
    contentClassName,
    infoTextClassName,
}: InfoBoxProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (href) {
        return (
            <div
                data-testid={testId}
                className={cn(
                    'flex flex-row items-start',
                    className,
                    composePaddingClasses(padding),
                    sPadding && composeStartPaddingClasses(sPadding),
                    ePadding && composeEndPaddingClasses(ePadding),
                    tPadding && composeTopPaddingClasses(tPadding),
                    bPadding && composeBottomPaddingClasses(bPadding),
                    hPadding && composeHorizontalPaddingClasses(hPadding),
                    vPadding && composeVerticalPaddingClasses(vPadding)
                )}
            >
                {icon && (
                    <Icon
                        className={info ? 'mt-1' : 'mt-0.5'}
                        icon={icon}
                        color={iconColor}
                        testId={testIds.infoBox.icon}
                        size={iconSize}
                    />
                )}
                <div
                    className={cn(
                        'space-y-1 w-full',
                        backgroundColor && composeBackgroundColorClasses(backgroundColor),
                        backgroundOpacity !== undefined && composeOpacityClasses(backgroundOpacity),
                        borderRadius && composeRadiusClasses(borderRadius),
                        borderColor && composeBorderColorClasses(borderColor),
                        borderWidth && composeBorderWidthClasses(borderWidth),
                        shadow && composeShadowClasses(shadow),
                        contentClassName
                    )}
                >
                    <Text size={titleSize} weight={titleWeight} color={titleColor} testId={testIds.infoBox.title}>
                        {title}
                    </Text>
                    {info && (
                        <Link href={href}>
                            <Text
                                className={cn('max-w-xl break-words', infoTextClassName)}
                                size={infoSize}
                                weight={infoWeight}
                                color={infoColor}
                                testId={testIds.infoBox.info}
                            >
                                {info}
                            </Text>
                        </Link>
                    )}
                    {children}
                </div>
            </div>
        );
    }

    return (
        <div
            data-testid={testId}
            className={cn(
                'flex flex-row items-start gap-x-2',
                composePaddingClasses(padding),
                sPadding && composeStartPaddingClasses(sPadding),
                ePadding && composeEndPaddingClasses(ePadding),
                tPadding && composeTopPaddingClasses(tPadding),
                bPadding && composeBottomPaddingClasses(bPadding),
                hPadding && composeHorizontalPaddingClasses(hPadding),
                vPadding && composeVerticalPaddingClasses(vPadding),
                backgroundColor && composeBackgroundColorClasses(backgroundColor),
                backgroundOpacity !== undefined && composeOpacityClasses(backgroundOpacity),
                borderRadius && composeRadiusClasses(borderRadius),
                borderColor && composeBorderColorClasses(borderColor),
                borderWidth && composeBorderWidthClasses(borderWidth),
                shadow && composeShadowClasses(shadow),
                className
            )}
        >
            {icon && (
                <Icon icon={icon} color={iconColor} className={info ? 'mt-1' : 'mt-0.5'} testId={testIds.infoBox.icon} size={iconSize} />
            )}
            <div className={cn('space-y-1 w-full')}>
                <HStack justify="between" gap={2} width="auto">
                    <Text size={titleSize} weight={titleWeight} color={titleColor} testId={testIds.infoBox.title}>
                        {title}
                    </Text>
                    {actionsView && (
                        <HStack justify="end" gap={2} width="auto" testId={testIds.infoBox.actionsView}>
                            {actionsView}
                        </HStack>
                    )}
                </HStack>
                {info && (
                    <Text
                        className={cn('max-w-xl break-words', infoTextClassName)}
                        size={infoSize}
                        weight={infoWeight}
                        color={infoColor}
                        testId={testIds.infoBox.info}
                    >
                        {info}
                    </Text>
                )}
                {children}
            </div>
        </div>
    );
}
