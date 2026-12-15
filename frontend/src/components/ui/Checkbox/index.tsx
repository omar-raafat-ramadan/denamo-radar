'use client';

import * as React from 'react';

import { testIds } from '@/components/constants/testIds';
import { composeBottomPaddingClasses } from '@/components/functions/composeBottomPaddingClasses';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeGapSizeClasses } from '@/components/functions/composeGapSizeClasses';
import { composeHorizontalGapSizeClasses } from '@/components/functions/composeHorizontalGapSizeClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composeJustifyClasses } from '@/components/functions/composeJustifyClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import { composeTopPaddingClasses } from '@/components/functions/composeTopPaddingClasses';
import { composeVerticalGapSizeClasses } from '@/components/functions/composeVerticalGapSizeClasses';
import { composeVerticalPaddingClasses } from '@/components/functions/composeVerticalPaddingClasses';
import { cn } from '@/components/utils';

import Label from '../Label';
import Text from '../Text';

import CheckboxIndicator from './components/CheckboxIndicator';
import CheckboxRoot from './components/CheckboxRoot';
import type { CheckboxProps } from './types/CheckboxProps';

export default function Checkbox({
    justify,
    backgroundColor,
    backgroundShade: _backgroundShade,
    size,
    label,
    labelSize,
    labelColor,
    labelWeight,
    description,
    descriptionSize = 'sm',
    descriptionColor = 'muted-foreground',
    descriptionWeight,
    shadow,
    borderRadius,
    borderColor,
    borderWidth,
    isDisabled,
    disabledTextColor,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    hGap,
    vGap,
    gap,
    defaultChecked,
    indicatorBackgroundColor,
    indicatorBackgroundShade: _indicatorBackgroundShade,
    iconColor,
    iconSize,
    ringColor,
    ringWidth,
    indicatorClassName,
    iconClassName,
    checkIcon: _checkIcon,
    className,
    testId = testIds.checkbox.base,
    ...props
}: CheckboxProps): React.JSX.Element {
    void _backgroundShade;
    void _indicatorBackgroundShade;
    void _checkIcon;
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            className={cn(
                'flex items-center gap-3',
                description && 'items-start',
                justify && composeJustifyClasses(justify),
                padding && composePaddingClasses(padding),
                sPadding && composeStartPaddingClasses(sPadding),
                ePadding && composeEndPaddingClasses(ePadding),
                tPadding && composeTopPaddingClasses(tPadding),
                bPadding && composeBottomPaddingClasses(bPadding),
                hPadding && composeHorizontalPaddingClasses(hPadding),
                vPadding && composeVerticalPaddingClasses(vPadding),
                gap && composeGapSizeClasses(gap),
                vGap && composeVerticalGapSizeClasses(vGap),
                hGap && composeHorizontalGapSizeClasses(hGap),
                className
            )}
            data-testid={testId}
        >
            <CheckboxRoot
                borderRadius={borderRadius}
                borderColor={borderColor}
                size={size}
                borderWidth={borderWidth}
                backgroundColor={backgroundColor}
                shadow={shadow}
                defaultChecked={defaultChecked}
                disabled={isDisabled}
                {...props}
            >
                <CheckboxIndicator
                    borderRadius={borderRadius}
                    borderColor={borderColor}
                    borderWidth={borderWidth}
                    shadow={shadow}
                    size={size}
                    indicatorBackgroundColor={indicatorBackgroundColor}
                    iconColor={iconColor}
                    iconSize={iconSize}
                    ringColor={ringColor}
                    ringWidth={ringWidth}
                    indicatorClassName={indicatorClassName}
                    iconClassName={iconClassName}
                />
            </CheckboxRoot>

            {(label != null || description != null) && (
                <div className="flex flex-col gap-1">
                    {typeof label === 'string' ? (
                        <Label
                            textSize={labelSize}
                            textColor={isDisabled ? disabledTextColor : labelColor}
                            testId={testIds.checkbox.label}
                            textWeight={labelWeight}
                            className={cn(isDisabled && 'opacity-80')}
                        >
                            {label}
                        </Label>
                    ) : (
                        label
                    )}

                    {description &&
                        (typeof description === 'string' ? (
                            <Text
                                size={descriptionSize}
                                color={isDisabled ? disabledTextColor : descriptionColor}
                                testId={testIds.checkbox.description}
                                weight={descriptionWeight}
                            >
                                {description}
                            </Text>
                        ) : (
                            description
                        ))}
                </div>
            )}
        </div>
    );
}
