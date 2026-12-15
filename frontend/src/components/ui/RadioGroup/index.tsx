'use client';

import * as React from 'react';
import type { JSX } from 'react';

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeFlexDirectionClasses } from '@/components/functions/composeFlexDirectionClasses';
import { composeGapSizeClasses } from '@/components/functions/composeGapSizeClasses';
import { composeHorizontalGapSizeClasses } from '@/components/functions/composeHorizontalGapSizeClasses';
import { composeVerticalGapSizeClasses } from '@/components/functions/composeVerticalGapSizeClasses';
import Text from '@/components/ui/Text';
import { cn } from '@/components/utils';

import { RadioGroupItem } from './components/RadioItem';
import type { RadioGroupProps } from './types/RadioGroupProps';

export default function RadioGroup({
    className,
    options,
    value,
    onValueChange,
    fontSize = componentsConfig.radioGroup.fontSize,
    fontWeight = componentsConfig.radioGroup.fontWeight,
    fontColor = componentsConfig.radioGroup.fontColor,
    gap,
    hGap,
    vGap,
    itemsGap = componentsConfig.radioGroup.itemsGap,
    itemsHGap = componentsConfig.radioGroup.itemsHGap,
    itemsVGap = componentsConfig.radioGroup.itemsVGap,
    direction = componentsConfig.radioGroup.direction,
    testId = testIds.radioGroup.base,
    // RadioItem-specific props
    backgroundColor,
    focusRingOffset,
    focusRingSize,
    focusRingColor,
    shadow,
    indicatorColor,
    isDisabled,
    itemClassName,
    optionClassName,
    ...props
}: RadioGroupProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    // Convert value to string for Radix UI (value should match option id)
    const stringValue: string | undefined = value !== undefined ? String(value) : undefined;
    
    function handleValueChange(newValue: string): void {
        if (onValueChange) {
            // Pass the id (newValue) to the callback
            onValueChange(newValue);
        }
    }
    
    return (
        <RadioGroupPrimitive.Root
            data-slot="radio-group"
            data-testid={testId}
            className={cn(
                'flex gap-3',
                composeFlexDirectionClasses(direction),
                gap !== undefined && composeGapSizeClasses(gap),
                hGap !== undefined && composeHorizontalGapSizeClasses(hGap),
                vGap !== undefined && composeVerticalGapSizeClasses(vGap),
                className
            )}
            value={stringValue}
            onValueChange={handleValueChange}
            {...props}
        >
            {options.map(({ id, label, isDisabled: itemIsDisabled }) => (
                <label
                    key={id}
                    data-testid={`${testIds.radioGroup.base}_container`}
                    className={cn(
                        'flex items-center',
                        itemIsDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
                        itemsGap && composeGapSizeClasses(itemsGap),
                        itemsHGap && composeHorizontalGapSizeClasses(itemsHGap),
                        itemsVGap && composeVerticalGapSizeClasses(itemsVGap),
                        optionClassName
                    )}
                >
                    {/* RadioItem */}
                    <RadioGroupItem
                        value={id}
                        disabled={isDisabled ?? itemIsDisabled}
                        backgroundColor={backgroundColor}
                        focusRingOffset={focusRingOffset}
                        focusRingSize={focusRingSize}
                        focusRingColor={focusRingColor}
                        shadow={shadow}
                        indicatorColor={indicatorColor}
                        itemClassName={itemClassName}
                    />

                    {typeof label === 'string' ? (
                        <Text size={fontSize} testId={testIds.radioGroup.label} weight={fontWeight} color={fontColor}>
                            {label}
                        </Text>
                    ) : (
                        label
                    )}
                </label>
            ))}
        </RadioGroupPrimitive.Root>
    );
}
