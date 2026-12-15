import type { JSX } from 'react';

import { Route } from 'lucide-react';

import VerticalStepper from '@/components/ui/VerticalStepper';

import { currentUser } from '../../constants/mockRequests';
import type { BusinessImpact, RequestType } from '../../types/Request';

type RequestRoutingCardProps = {
    requestType: RequestType | undefined;
    businessImpact: BusinessImpact | undefined;
};

type Step = { title: string; description: string };

function getSteps(requestType: RequestType, businessImpact: BusinessImpact | undefined): Step[] {
    const submitted = { title: 'Submitted', description: `By ${currentUser.name}` };

    if (requestType === 'defect' && businessImpact === 'critical') {
        return [
            submitted,
            { title: 'Technology triage', description: `Skips HOD approval · ${currentUser.approvingHod.name} is notified` },
            { title: 'Fix & verification', description: 'Technology confirms severity, fixes and tests' },
        ];
    }

    return [
        submitted,
        { title: 'HOD approval', description: currentUser.approvingHod.name },
        requestType === 'defect'
            ? { title: 'Technology triage', description: 'Severity and priority are confirmed' }
            : { title: 'Product assessment', description: 'Business value and effort are evaluated' },
    ];
}

export default function RequestRoutingCard({ requestType, businessImpact }: RequestRoutingCardProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <section className="rounded-xl border bg-card p-5 shadow-xs">
            <div className="flex items-center gap-2">
                <Route className="size-4 text-muted-foreground" />
                <h2 className="text-sm font-semibold">How this request is routed</h2>
            </div>

            {requestType ? (
                <VerticalStepper
                    className="mt-4"
                    steps={getSteps(requestType, businessImpact).map((step, index) => ({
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
