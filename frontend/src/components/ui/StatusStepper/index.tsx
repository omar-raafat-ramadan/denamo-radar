import { Fragment, type JSX } from 'react';

import { Circle, CircleCheck } from 'lucide-react';

import HStack from '@/components/layout/HStack';
import { cn } from '@/components/utils';

import Text from '../Text';

export type Step = {
    id: string;
    title: string;
    isChecked: boolean;
};

export type StatusStepperProps = {
    steps: Step[];
};

export function StatusStepper({ steps }: StatusStepperProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <HStack gap={2} justify="start" alignItems="center">
            {steps.map((step, index) => (
                <Fragment key={step.id}>
                    <HStack gap={2} className="w-auto">
                        {step.isChecked ? <CircleCheck className="w-4 h-4 text-primary" /> : <Circle className="w-4 h-4 text-border" />}
                        <Text
                            className={cn(step.isChecked ? 'text-foreground font-medium' : 'text-muted-foreground font-normal', 'text-sm')}
                        >
                            {step.title}
                        </Text>
                    </HStack>
                    {index < steps.length - 1 && (
                        <div className="h-0.5 w-20">
                            <div className={'h-full transition-colors bg-border'} />
                        </div>
                    )}
                </Fragment>
            ))}
        </HStack>
    );
}
