import type { JSX } from 'react';
import React, { useState } from 'react';

import { testIds } from '@/components/constants/testIds';
import HStack from '@/components/layout/HStack';
import { cn } from '@/components/utils';

import View from '../../layout/View';

import StepItem from './components/StepItem';
import StepNavigation from './components/StepNavigation';
import type { StepperProps } from './constants/StepperProps';

export default function Stepper({
    steps,
    initialCurrentStep = 0,
    className,
    testId = testIds.stepper.base,
    ...props
}: StepperProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Constants
    // ----------------------------------------------------------------------------------------------------
    const [currentStep, setCurrentStep] = useState(initialCurrentStep);

    // ----------------------------------------------------------------------------------------------------
    //MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <View className={cn('w-full mx-auto py-10', className)} testId={testId}>
            <HStack className="relative mb-8" justify="between" alignItems="center">
                {steps.map((step, index) => (
                    // StepItem is the main component that renders the step item
                    <StepItem
                        key={index}
                        index={index}
                        currentStep={currentStep}
                        step={step}
                        isLastStep={index === steps.length - 1}
                        {...props}
                    />
                ))}
            </HStack>

            {/* Delete It Later */}
            <StepNavigation currentStep={currentStep} steps={steps} setCurrentStep={setCurrentStep} />
        </View>
    );
}
