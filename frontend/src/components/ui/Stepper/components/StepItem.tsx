import type { JSX } from 'react';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBorderColorClasses } from '@/components/functions/composeBorderColorClasses';
import { composeBorderWidthClasses } from '@/components/functions/composeBorderWidthClasses';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeHeightClasses } from '@/components/functions/composeHeightClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composeOutlineClasses } from '@/components/functions/composeOutlineClasses';
import { composeOutlineColorClasses } from '@/components/functions/composeOutlineColorClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeVerticalPaddingClasses } from '@/components/functions/composeVerticalPaddingClasses';
import { composeWidthClasses } from '@/components/functions/composeWidthClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { Height } from '@/components/types/Height';
import type { Opacity } from '@/components/types/Opacity';
import type { Outline } from '@/components/types/Outline';
import type { Padding } from '@/components/types/Padding';
import type { Radius } from '@/components/types/Radius';
import type { Shadow } from '@/components/types/Shadow';
import type { Size } from '@/components/types/Size';
import type { Width } from '@/components/types/Width';
import { cn } from '@/components/utils';

import Icon from '../../Icon';
import Text from '../../Text';
import type { Step } from '../constants/Step';

import type { StepInfoProps } from './StepInfo';
import StepInfo from './StepInfo';
import type { StepLineProps } from './StepLine';
import StepLine from './StepLine';

export type StepItemProps = Omit<StepInfoProps, 'title' | 'subtitle'> &
    Omit<StepLineProps, 'isLastStep' | 'index' | 'currentStep'> & {
        index: number;
        currentStep: number;
        step: Step;
        isLastStep: boolean;
        completedStepBackground?: Adaptive<Color>;
        completedStepOpacity?: Adaptive<Opacity>;
        completedStepFontColor?: Adaptive<Color>;
        currentStepBackground?: Adaptive<Color>;
        currentStepOpacity?: Adaptive<Opacity>;
        currentStepFontColor?: Adaptive<Color>;
        pendingStepBackground?: Adaptive<Color>;
        pendingStepOpacity?: Adaptive<Opacity>;
        pendingStepFontColor?: Adaptive<Color>;
        iconSize?: Adaptive<Size>;
        borderRadius?: Adaptive<Radius>;
        itemBorderColor?: Adaptive<Color>;
        itemBorderWidth?: Adaptive<BorderWidth>;
        padding?: Adaptive<Padding>;
        hPadding?: Adaptive<Padding>;
        vPadding?: Adaptive<Padding>;
        outlineColor?: Adaptive<Color>;
        outlineSize?: Adaptive<Outline>;
        shadow?: Adaptive<Shadow>;
        width?: Adaptive<Width>;
        height?: Adaptive<Height>;
        isCanceled?: boolean;
        itemClassName?: string;
        lastItemClassName?: string;
        testID?: string;
    };

export default function StepItem({
    index,
    currentStep,
    step,
    isLastStep,
    width = componentsConfig.stepper.item.width,
    height = componentsConfig.stepper.item.height,
    completedStepBackground = componentsConfig.stepper.item.completedStepBackground,
    completedStepOpacity,
    completedStepFontColor = componentsConfig.stepper.item.completedStepFontColor,
    currentStepBackground = componentsConfig.stepper.item.currentStepBackground,
    currentStepOpacity,
    currentStepFontColor = componentsConfig.stepper.item.currentStepFontColor,
    pendingStepBackground = componentsConfig.stepper.item.pendingStepBackground,
    pendingStepOpacity,
    pendingStepFontColor = componentsConfig.stepper.item.pendingStepFontColor,
    iconSize = componentsConfig.stepper.item.iconSize,
    borderRadius = componentsConfig.stepper.item.borderRadius,
    padding,
    hPadding,
    vPadding,
    outlineColor,
    outlineSize,
    itemBorderColor = componentsConfig.stepper.item.itemBorderColor,
    itemBorderWidth = componentsConfig.stepper.item.itemBorderWidth,
    shadow = componentsConfig.stepper.item.shadow,
    isCanceled = componentsConfig.stepper.item.isCanceled,
    itemClassName,
    lastItemClassName,
    testId = testIds.stepper.item,
    ...props
}: StepItemProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Constants
    // ----------------------------------------------------------------------------------------------------
    const { title, subtitle, label, icon } = step;

    const isCompleted = index < currentStep;
    const isActiveLastStep = index === currentStep && isLastStep;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function getStepItemVariantClasses(index: number): string {
        if (isActiveLastStep && isCanceled) {
            return cn(
                composeBackgroundColorClasses('secondary'),
                composeFontColorClasses('destructive'),
                composeBorderWidthClasses('border-2'),
                composeBorderColorClasses('destructive'),
                lastItemClassName
            );
        }
        if (isCompleted) {
            return cn(
                composeBackgroundColorClasses(completedStepBackground),
                completedStepOpacity !== undefined && composeOpacityClasses(completedStepOpacity),
                composeFontColorClasses(completedStepFontColor),
                itemClassName
            );
        }
        if (index === currentStep) {
            return cn(
                composeBackgroundColorClasses(currentStepBackground),
                currentStepOpacity !== undefined && composeOpacityClasses(currentStepOpacity),
                composeFontColorClasses(currentStepFontColor),
                itemClassName
            );
        }
        return cn(
            composeBackgroundColorClasses(pendingStepBackground),
            pendingStepOpacity !== undefined && composeOpacityClasses(pendingStepOpacity),
            composeFontColorClasses(pendingStepFontColor),
            itemClassName
        );
    }

    function getIconColor(): Adaptive<Color> {
        if (isActiveLastStep && isCanceled) {
            return 'destructive';
        }
        if (isCompleted) {
            return completedStepFontColor;
        }
        if (index === currentStep) {
            return currentStepFontColor;
        }
        return pendingStepFontColor;
    }

    function renderStepContent(): JSX.Element {
        if (icon) {
            return <Icon icon={icon} size={iconSize} color={getIconColor()} testId={testIds.stepper.icon} />;
        }
        if (label) {
            return <Text color={getIconColor()}>{label}</Text>;
        }
        return <Text color={getIconColor()}>{index + 1}</Text>;
    }

    // ----------------------------------------------------------------------------------------------------
    //MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div key={index} className={cn('flex flex-col items-center flex-1 relative', itemClassName)}>
            {/* Step Circle with Icon/Label */}
            <div
                data-testid={testId}
                className={cn(
                    'flex items-center justify-center z-10',
                    composeWidthClasses(width),
                    composeHeightClasses(height),
                    composeRadiusClasses(borderRadius),
                    composeBorderColorClasses(itemBorderColor),
                    composeBorderWidthClasses(itemBorderWidth),
                    outlineColor && composeOutlineColorClasses(outlineColor),
                    outlineSize && composeOutlineClasses(outlineSize),
                    padding && composePaddingClasses(padding),
                    hPadding && composeHorizontalPaddingClasses(hPadding),
                    vPadding && composeVerticalPaddingClasses(vPadding),
                    composeShadowClasses(shadow),
                    getStepItemVariantClasses(index)
                )}
            >
                {renderStepContent()}
            </div>

            {/* Step Info */}
            <StepInfo title={title} subtitle={subtitle} {...props} />

            {/* Connecting Line */}
            <StepLine isLastStep={isLastStep} index={index} currentStep={currentStep} {...props} />
        </div>
    );
}
