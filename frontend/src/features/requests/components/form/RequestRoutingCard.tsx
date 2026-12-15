'use client';

import type { JSX } from 'react';

import { Route } from 'lucide-react';

import VerticalStepper from '@/components/ui/VerticalStepper';
import { useLocale } from '@/i18n/LocaleProvider';

import type { BusinessImpact, RequestType } from '../../types/Request';
import type { AppMessages } from '@/i18n/messages/en';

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
    approvingHodName: string,
    form: AppMessages['form']
): Step[] {
    const submitted = { title: form.stepSubmitted, description: requesterName };

    if (requestType === 'DEFECT' && businessImpact === 'CRITICAL') {
        return [
            submitted,
            { title: form.stepExpeditedTriage, description: approvingHodName },
            { title: form.stepFixVerification, description: form.stepTechDelivery },
        ];
    }

    return [
        submitted,
        { title: form.stepHodApproval, description: approvingHodName },
        requestType === 'DEFECT'
            ? { title: form.stepTechDelivery, description: form.stepFixVerification }
            : { title: form.stepTechDelivery, description: form.whatHappensNext },
    ];
}

export default function RequestRoutingCard({
    requestType,
    businessImpact,
    requesterName,
    approvingHodName,
}: RequestRoutingCardProps): JSX.Element {
    const { t } = useLocale();
    return (
        <section className="rounded-xl border bg-card p-5 shadow-xs">
            <div className="flex items-center gap-2">
                <Route className="size-4 text-muted-foreground" />
                <h2 className="text-sm font-bold">{t.form.routingTitle}</h2>
            </div>

            {requestType ? (
                <VerticalStepper
                    className="mt-4"
                    steps={getSteps(requestType, businessImpact, requesterName, approvingHodName, t.form).map((step, index) => ({
                        id: step.title,
                        title: step.title,
                        description: step.description,
                        state: index === 0 ? 'complete' : 'upcoming',
                    }))}
                />
            ) : (
                <p className="mt-3 text-sm text-muted-foreground">{t.form.chooseTypeHint}</p>
            )}
        </section>
    );
}
