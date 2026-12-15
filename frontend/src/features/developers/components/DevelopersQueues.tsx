'use client';

import type { JSX } from 'react';

import type { BackendQueueTab } from '@/features/requests/components/workflow/BackendQueueView';
import BackendQueueView from '@/features/requests/components/workflow/BackendQueueView';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';

const tabs: BackendQueueTab[] = [
    {
        id: 'assessment',
        label: 'Technical Assessment',
        description: 'Triaged requests awaiting engineering impact analysis, effort estimate, and severity confirmation.',
        endpoint: requestsRoutes.api.base(),
        queryKey: 'dev-assessment',
        status: 'UNDER_ASSESSMENT',
        emptyTitle: 'No requests under assessment',
        emptyDescription: 'Requests triaged by Product will appear here for technical assessment.',
        actions: [
            { label: 'Assess', modal: 'assess', variant: 'default', whenStatuses: ['UNDER_ASSESSMENT', 'PENDING_TECH_REVIEW'] },
        ],
    },
    {
        id: 'development-plan',
        label: 'Development Plan',
        description: 'Planned and In Progress requests across sprints and backlog.',
        endpoint: requestsRoutes.api.developmentPlan(),
        queryKey: 'development-plan',
        emptyTitle: 'Development plan is empty',
        emptyDescription: 'Planned and in-progress requests will appear here.',
        actions: [
            { label: 'Schedule', modal: 'schedule-development', variant: 'outline', whenStatuses: ['PLANNED'] },
            { label: 'Complete & QA', modal: 'complete-development', variant: 'default', whenStatuses: ['IN_PROGRESS'] },
        ],
    },
    {
        id: 'in-progress',
        label: 'In Development',
        description: 'Active implementation items ready to be completed and handed over to QA.',
        endpoint: requestsRoutes.api.base(),
        queryKey: 'dev-active',
        status: 'IN_PROGRESS',
        emptyTitle: 'No requests in development',
        emptyDescription: 'Open a planned/scheduled request to start development, or check the Development Plan tab.',
        actions: [
            { label: 'Complete & QA', modal: 'complete-development', variant: 'default', whenStatuses: ['IN_PROGRESS'] },
        ],
    },
];

export default function DevelopersQueues({ stageId }: { stageId?: string }): JSX.Element {
    return (
        <BackendQueueView
            title="Engineering & Development"
            description="Complete technical assessments, schedule sprints, and deliver work to QA."
            tabs={tabs}
            initialTabId={stageId}
        />
    );
}
