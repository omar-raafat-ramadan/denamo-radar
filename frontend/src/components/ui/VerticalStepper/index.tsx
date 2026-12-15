import type { JSX, ReactNode } from 'react';

import { Check, X } from 'lucide-react';

import { cn } from '@/components/utils';

export type VerticalStepState = 'complete' | 'current' | 'upcoming' | 'rejected';

export type VerticalStep = {
    id: string;
    title: string;
    description?: ReactNode;
    state: VerticalStepState;
};

export type VerticalStepperProps = {
    steps: VerticalStep[];
    className?: string;
};

const markerClasses: Record<VerticalStepState, string> = {
    complete: 'border-primary bg-primary text-primary-foreground',
    current: 'border-primary bg-background text-primary ring-4 ring-primary/15',
    upcoming: 'bg-background text-muted-foreground',
    rejected: 'border-destructive bg-destructive text-white',
};

export default function VerticalStepper({ steps, className }: VerticalStepperProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <ol className={cn('flex flex-col', className)}>
            {steps.map((step, index) => (
                <li key={step.id} className="relative flex gap-3 pb-5 last:pb-0" aria-current={step.state === 'current' ? 'step' : undefined}>
                    {index < steps.length - 1 && (
                        <span
                            className={cn('absolute start-[11px] top-6 bottom-0 w-px', step.state === 'complete' ? 'bg-primary' : 'bg-border')}
                            aria-hidden
                        />
                    )}
                    <span
                        className={cn(
                            'relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium',
                            markerClasses[step.state]
                        )}
                    >
                        {step.state === 'complete' && <Check className="size-3.5" />}
                        {step.state === 'rejected' && <X className="size-3.5" />}
                        {step.state === 'current' && <span className="size-2 rounded-full bg-primary" />}
                        {step.state === 'upcoming' && index + 1}
                    </span>
                    <div className="flex min-w-0 flex-col pt-0.5">
                        <span className={cn('text-sm font-medium', step.state === 'upcoming' && 'text-muted-foreground')}>{step.title}</span>
                        {step.description && <span className="text-xs text-pretty text-muted-foreground">{step.description}</span>}
                    </div>
                </li>
            ))}
        </ol>
    );
}
