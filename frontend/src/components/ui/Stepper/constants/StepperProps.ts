import type { StepItemProps } from '../components/StepItem';

import type { Step } from './Step';

export type StepperProps = Omit<StepItemProps, 'index' | 'currentStep' | 'step' | 'isLastStep'> & {
    steps: Step[];
    initialCurrentStep?: number;
    className?: string;
    testID?: string;
};
