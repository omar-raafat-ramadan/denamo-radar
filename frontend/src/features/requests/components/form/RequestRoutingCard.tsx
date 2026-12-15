import type { JSX } from 'react';

import { Route } from 'lucide-react';

import VerticalStepper from '@/components/ui/VerticalStepper';

import type { BusinessImpact, RequestType } from '../../types/Request';

type RequestRoutingCardProps = {
    requestType: RequestType | undefined;
    businessImpact: BusinessImpact | undefined;
    requesterName: string;
    approvingHodName: string;
};

type Step = { title: string; description: string };

function getSteps(
    requestType: RequestType,
    businessImpact: BusinessImpact | undefined,
    requesterName: string,
    approvingHodName: string
): Step[] {
    const submitted = { title: 'Submitted', description: `By ${requesterName}` };

    if (requestType === 'DEFECT' && businessImpact === 'CRITICAL') {
        return [
            submitted,
            { title: 'Technology review', description: `Skips HOD approval · ${approvingHodName} is notified` },
            { title: 'Assessment & fix', description: 'Technology confirms severity, fixes and verifies' },
        ];
    }

    return [
        submitted,
        { title: 'HOD approval', description: approvingHodName },
        requestType === 'DEFECT'
            ? { title: 'Technology triage', description: 'Severity and priority are confirmed' }
            : { title: 'Product triage & assessment', description: 'Business value and effort are evaluated' },
    ];
}

export default function RequestRoutingCard({
    requestType,
    businessImpact,
    requesterName,
    approvingHodName,
}: RequestRoutingCardProps): JSX.Element {
    return (
        <section className="rounded-xl border bg-card p-5 shadow-xs">
            <div className="flex items-center gap-2">
                <Route className="size-4 text-muted-foreground" />
                <h2 className="text-sm font-bold">How this request is routed</h2>
            </div>

            {requestType ? (
                <VerticalStepper
                    className="mt-4"
                    steps={getSteps(requestType, businessImpact, requesterName, approvingHodName).map((step, index) => ({
                        id: step.title,
                        title: step.title,
                        description: step.description,
                        state: index === 0 ? 'complete' : 'upcoming',
                    }))}
                />
            ) : (
                <p className="mt-3 text-sm text-muted-foreground">Choose a request type to see who reviews it next.</p>
            )}
        </section>
    );
}
