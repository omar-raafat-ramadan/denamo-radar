import type { JSX } from 'react';

import HStack from '@/components/layout/HStack';

import { Button } from '../../Button';
import type { Step } from '../constants/Step';

type StepNavigationProps = {
    currentStep: number;
    steps: Step[];
    setCurrentStep: (step: number) => void;
};

export default function StepNavigation({ currentStep, steps, setCurrentStep }: StepNavigationProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function goNext(): void {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    }

    function goBack(): void {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    }

    // ----------------------------------------------------------------------------------------------------
    //MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <HStack className="justify-center" gap={4}>
            <Button variant={currentStep === 0 ? 'secondary' : 'default'} disabled={currentStep === 0} onClick={goBack}>
                Back
            </Button>
            <Button
                variant={currentStep === steps.length - 1 ? 'secondary' : 'default'}
                disabled={currentStep === steps.length - 1}
                onClick={goNext}
            >
                Next
            </Button>
        </HStack>
    );
}
