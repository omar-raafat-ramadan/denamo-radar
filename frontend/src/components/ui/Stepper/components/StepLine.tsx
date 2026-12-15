import type { JSX } from 'react';

import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import { cn } from '@/components/utils';

import { Separator } from '../../Separator';

export type StepLineProps = {
    isLastStep: boolean;
    index: number;
    currentStep: number;
    solidLineBorderColor?: Adaptive<Color>;
    dashedLineBorderColor?: Adaptive<Color>;
    stepLineClassName?: string;
    testId?: string;
};

export default function StepLine({
    isLastStep,
    // index,
    // currentStep,
    // solidLineBorderColor = componentsConfig.stepper.line.solidLineBorderColor,
    // dashedLineBorderColor = componentsConfig.stepper.line.dashedLineBorderColor,
    stepLineClassName,
    // testId = testIds.stepper.line,
}: StepLineProps): JSX.Element | null {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (isLastStep) {
        return null;
    }

    return (
        <Separator
            // variant={index < currentStep ? 'solid' : 'dashed'}
            // borderColor={index < currentStep ? solidLineBorderColor : dashedLineBorderColor}
            className={cn('absolute top-6 bg-white start-1/2', stepLineClassName)}
            // testId={testId}
        />
    );
}
