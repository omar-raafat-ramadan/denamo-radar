'use client';

import type { JSX } from 'react';

import type { BackendQueueTab } from '@/features/requests/components/workflow/BackendQueueView';
import BackendQueueView from '@/features/requests/components/workflow/BackendQueueView';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';

const tabs: BackendQueueTab[] = [
    {
        id: 'intake',
        label: 'Tech Intake Queue',
        description: 'Requests approved by HOD (or High-impact defects) awaiting Product triage.',
        endpoint: requestsRoutes.api.intakeQueue(),
        queryKey: 'intake-queue',
        emptyTitle: 'Intake queue is clear',
        emptyDescription: 'No requests are currently waiting for Product triage.',
        actions: [
            { label: 'Triage', modal: 'triage', variant: 'default', whenStatuses: ['PENDING_TECH_REVIEW'] },
            { label: 'Decline', modal: 'decline', variant: 'outline', whenStatuses: ['PENDING_TECH_REVIEW', 'UNDER_ASSESSMENT', 'ASSESSED', 'DEFERRED'] },
        ],
    },
    {
        id: 'prioritization',
        label: 'Assessed & Prioritization',
        description: 'Technically assessed requests ready for Product prioritization (Approve, Defer, or Decline).',
        endpoint: requestsRoutes.api.base(),
        queryKey: 'pm-assessed',
        status: 'ASSESSED',
        emptyTitle: 'Nothing awaiting prioritization',
        emptyDescription: 'Assessed requests will appear here once engineering completes technical assessment.',
        actions: [{ label: 'Prioritize', modal: 'prioritize', variant: 'default', whenStatuses: ['ASSESSED'] }],
    },
    {
        id: 'deferred',
        label: 'Deferred',
        description: 'Previously deferred requests that can be re-prioritized.',
        endpoint: requestsRoutes.api.base(),
        queryKey: 'pm-deferred',
        status: 'DEFERRED',
        emptyTitle: 'No deferred requests',
        emptyDescription: 'Deferred requests will appear here for future re-evaluation.',
        actions: [{ label: 'Re-prioritize', modal: 'prioritize', variant: 'outline', whenStatuses: ['DEFERRED'] }],
    },
    {
        id: 'requirements',
        label: 'Requirements Readiness',
        description: 'Approved requests awaiting finalized specification, acceptance criteria, and Definition of Ready.',
        endpoint: requestsRoutes.api.base(),
        queryKey: 'pm-requirements',
        status: 'APPROVED_FOR_PLANNING',
        emptyTitle: 'No requests awaiting requirements',
        emptyDescription: 'Requests approved for planning will appear here for requirements finalization.',
        actions: [
            {
                label: 'Finalize Requirements',
                modal: 'finalize-requirements',
                variant: 'default',
                whenStatuses: ['APPROVED_FOR_PLANNING'],
            },
        ],
    },
];

export default function ProductManagerQueues({ stageId }: { stageId?: string }): JSX.Element {
    return (
        <BackendQueueView
            title="Product Manager"
            description="Triage incoming requests, prioritize assessed work, and finalize requirements before development."
            tabs={tabs}
            initialTabId={stageId}
        />
    );
}
