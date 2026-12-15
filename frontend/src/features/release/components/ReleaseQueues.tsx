'use client';

import type { JSX } from 'react';
import { useMemo } from 'react';

import type { BackendQueueTab } from '@/features/requests/components/workflow/BackendQueueView';
import BackendQueueView from '@/features/requests/components/workflow/BackendQueueView';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';
import { useLocale } from '@/i18n/LocaleProvider';
import { Permission } from '@/modules/auth/enums/Permission';

export default function ReleaseQueues({ stageId }: { stageId?: string }): JSX.Element {
    const { t } = useLocale();
    const q = t.queues;

    const tabs = useMemo<BackendQueueTab[]>(
        () => [
            {
                id: 'ready-for-release',
                label: q.readyForRelease,
                description: q.readyForReleaseDesc,
                endpoint: requestsRoutes.api.base(),
                queryKey: 'ready-for-release',
                status: 'READY_FOR_RELEASE',
                emptyTitle: q.readyEmptyTitle,
                emptyDescription: q.readyEmptyDesc,
                actions: [
                    {
                        label: q.approveRelease,
                        modal: 'release-approve',
                        variant: 'outline',
                        whenStatuses: ['READY_FOR_RELEASE'],
                        when: (request) => !request.releaseApprovedAt,
                        requiredPermissions: [Permission.REQUESTS_APPROVE_RELEASE],
                    },
                    {
                        label: q.recordRelease,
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
                label: q.released,
                description: q.releasedDesc,
                endpoint: requestsRoutes.api.base(),
                queryKey: 'released',
                status: 'RELEASED',
                emptyTitle: q.releasedEmptyTitle,
                emptyDescription: q.releasedEmptyDesc,
                actions: [
                    {
                        label: q.verifyClose,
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
                label: q.closed,
                description: q.closedDesc,
                endpoint: requestsRoutes.api.base(),
                queryKey: 'closed',
                status: 'CLOSED',
                emptyTitle: q.closedEmptyTitle,
                emptyDescription: q.closedEmptyDesc,
            },
        ],
        [q]
    );

    return <BackendQueueView title={q.releaseTitle} description={q.releaseDescription} tabs={tabs} initialTabId={stageId} />;
}
