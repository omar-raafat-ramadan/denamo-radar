'use client';

import type { JSX } from 'react';

import type { BackendQueueTab } from '@/features/requests/components/workflow/BackendQueueView';
import BackendQueueView from '@/features/requests/components/workflow/BackendQueueView';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';

const tabs: BackendQueueTab[] = [
    {
        id: 'qa-queue',
        label: 'QA Queue',
        description: 'Completed development items handed over to QA for testing.',
        endpoint: requestsRoutes.api.qaQueue(),
        queryKey: 'qa-queue',
        emptyTitle: 'QA queue is empty',
        emptyDescription: 'Requests handed over from development will appear here.',
        actions: [
            { label: 'Pass QA', modal: 'qa-pass', variant: 'default', whenStatuses: ['IN_QA'] },
            { label: 'Fail QA', modal: 'qa-fail', variant: 'outline', whenStatuses: ['IN_QA'] },
        ],
    },
    {
        id: 'uat-queue',
        label: 'Pending UAT',
        description: 'Requests awaiting Business User Acceptance Testing sign-off.',
        endpoint: requestsRoutes.api.uatQueue(),
        queryKey: 'uat-queue',
        emptyTitle: 'No requests in UAT',
        emptyDescription: 'Requests that pass QA will appear here for Business UAT.',
        actions: [
            { label: 'Approve UAT', modal: 'uat-approve', variant: 'default', whenStatuses: ['PENDING_UAT'] },
            { label: 'Reject UAT', modal: 'uat-reject', variant: 'outline', whenStatuses: ['PENDING_UAT'] },
        ],
    },
];

export default function QaQueues({ stageId }: { stageId?: string }): JSX.Element {
    return (
        <BackendQueueView
            title="QA & UAT Verification"
            description="Verify acceptance criteria and regression tests in QA, and complete Business UAT sign-off."
            tabs={tabs}
            initialTabId={stageId}
        />
    );
}
