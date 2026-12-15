'use client';

import type { JSX } from 'react';
import { useMemo } from 'react';

import type { BackendQueueTab } from '@/features/requests/components/workflow/BackendQueueView';
import BackendQueueView from '@/features/requests/components/workflow/BackendQueueView';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';
import { useLocale } from '@/i18n/LocaleProvider';
import { Permission } from '@/modules/auth/enums/Permission';

export default function ProductManagerQueues({ stageId }: { stageId?: string }): JSX.Element {
    const { t } = useLocale();
    const q = t.queues;

    const tabs = useMemo<BackendQueueTab[]>(
        () => [
            {
                id: 'intake',
                label: q.intake,
                description: q.intakeDesc,
                endpoint: requestsRoutes.api.intakeQueue(),
                queryKey: 'intake-queue',
                emptyTitle: q.intakeEmptyTitle,
                emptyDescription: q.intakeEmptyDesc,
                requiredPermissions: [Permission.REQUESTS_TRIAGE_PRODUCT],
                actions: [
                    {
                        label: q.triage,
                        modal: 'triage',
                        variant: 'default',
                        whenStatuses: ['PENDING_TECH_REVIEW'],
                        requiredPermissions: [Permission.REQUESTS_TRIAGE_PRODUCT],
                    },
                    {
                        label: q.decline,
                        modal: 'decline',
                        variant: 'outline',
                        whenStatuses: ['PENDING_TECH_REVIEW', 'UNDER_ASSESSMENT', 'ASSESSED', 'DEFERRED'],
                        when: (request) => request.type === 'FEATURE',
                        requiredPermissions: [Permission.REQUESTS_TRIAGE_PRODUCT, Permission.REQUESTS_APPROVE_RELEASE],
                    },
                ],
            },
            {
                id: 'prioritization',
                label: q.prioritization,
                description: q.prioritizationDesc,
                endpoint: requestsRoutes.api.base(),
                queryKey: 'pm-assessed',
                status: 'ASSESSED',
                emptyTitle: q.prioritizationEmptyTitle,
                emptyDescription: q.prioritizationEmptyDesc,
                requiredPermissions: [Permission.REQUESTS_APPROVE_RELEASE, Permission.REQUESTS_TRIAGE_PRODUCT],
                actions: [
                    {
                        label: q.prioritize,
                        modal: 'prioritize',
                        variant: 'default',
                        whenStatuses: ['ASSESSED'],
                        requiredPermissions: [Permission.REQUESTS_APPROVE_RELEASE, Permission.REQUESTS_TRIAGE_PRODUCT],
                    },
                ],
            },
            {
                id: 'deferred',
                label: q.deferred,
                description: q.deferredDesc,
                endpoint: requestsRoutes.api.base(),
                queryKey: 'pm-deferred',
                status: 'DEFERRED',
                emptyTitle: q.deferredEmptyTitle,
                emptyDescription: q.deferredEmptyDesc,
                requiredPermissions: [Permission.REQUESTS_APPROVE_RELEASE, Permission.REQUESTS_TRIAGE_PRODUCT],
                actions: [
                    {
                        label: q.reprioritize,
                        modal: 'prioritize',
                        variant: 'outline',
                        whenStatuses: ['DEFERRED'],
                        requiredPermissions: [Permission.REQUESTS_APPROVE_RELEASE, Permission.REQUESTS_TRIAGE_PRODUCT],
                    },
                ],
            },
            {
                id: 'requirements',
                label: q.requirements,
                description: q.requirementsDesc,
                endpoint: requestsRoutes.api.base(),
                queryKey: 'pm-requirements',
                status: 'APPROVED_FOR_PLANNING',
                emptyTitle: q.requirementsEmptyTitle,
                emptyDescription: q.requirementsEmptyDesc,
                requiredPermissions: [Permission.REQUESTS_TRIAGE_PRODUCT],
                actions: [
                    {
                        label: q.finalizeRequirements,
                        modal: 'finalize-requirements',
                        variant: 'default',
                        whenStatuses: ['APPROVED_FOR_PLANNING'],
                        requiredPermissions: [Permission.REQUESTS_TRIAGE_PRODUCT],
                    },
                ],
            },
        ],
        [q]
    );

    return <BackendQueueView title={q.pmTitle} description={q.pmDescription} tabs={tabs} initialTabId={stageId} />;
}
