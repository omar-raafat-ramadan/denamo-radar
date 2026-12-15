'use client';

import type { JSX } from 'react';

import type { BackendQueueTab } from '@/features/requests/components/workflow/BackendQueueView';
import BackendQueueView from '@/features/requests/components/workflow/BackendQueueView';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';
import { Permission } from '@/modules/auth/enums/Permission';

const tabs: BackendQueueTab[] = [
    {
        id: 'ready-for-release',
        label: 'Ready for Release',
        description: 'UAT-approved requests awaiting production release authorization and deployment.',
        endpoint: requestsRoutes.api.base(),
        queryKey: 'ready-for-release',
        status: 'READY_FOR_RELEASE',
        emptyTitle: 'No requests ready for release',
        emptyDescription: 'Requests approved in UAT will appear here for release approval and deployment.',
        actions: [
            {
                label: 'Approve Release',
                modal: 'release-approve',
                variant: 'outline',
                whenStatuses: ['READY_FOR_RELEASE'],
                when: (request) => !request.releaseApprovedAt,
                requiredPermissions: [Permission.REQUESTS_APPROVE_RELEASE],
            },
            {
                label: 'Record Release',
                modal: 'record-release',
                variant: 'default',
                whenStatuses: ['READY_FOR_RELEASE'],
                when: (request) => Boolean(request.releaseApprovedAt),
                requiredPermissions: [Permission.REQUESTS_APPROVE_RELEASE, Permission.REQUESTS_ASSESS_TECHNICAL],
            },
        ],
    },
    {
        id: 'released',
        label: 'Released',
        description: 'Requests deployed to production awaiting final verification and closure.',
        endpoint: requestsRoutes.api.base(),
        queryKey: 'released',
        status: 'RELEASED',
        emptyTitle: 'No released requests yet',
        emptyDescription: 'Released requests will appear here for production verification and closure.',
        actions: [
            {
                label: 'Verify & Close',
                modal: 'close-request',
                variant: 'default',
                whenStatuses: ['RELEASED'],
                requiredPermissions: [
                    Permission.REQUESTS_APPROVE_RELEASE,
                    Permission.REQUESTS_ASSESS_TECHNICAL,
                    Permission.REQUESTS_TRIAGE_PRODUCT,
                ],
            },
        ],
    },
    {
        id: 'closed',
        label: 'Closed',
        description: 'Completed and closed requests.',
        endpoint: requestsRoutes.api.base(),
        queryKey: 'closed',
        status: 'CLOSED',
        emptyTitle: 'No closed requests',
        emptyDescription: 'Closed requests will appear here.',
    },
];

export default function ReleaseQueues({ stageId }: { stageId?: string }): JSX.Element {
    return (
        <BackendQueueView
            title="Release & Closure"
            description="Authorize production deployments, record release versions, and verify closure."
            tabs={tabs}
            initialTabId={stageId}
        />
    );
}
