'use client';

import type { JSX } from 'react';
import { useMemo } from 'react';

import type { BackendQueueTab } from '@/features/requests/components/workflow/BackendQueueView';
import BackendQueueView from '@/features/requests/components/workflow/BackendQueueView';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';
import { useLocale } from '@/i18n/LocaleProvider';
import { Permission } from '@/modules/auth/enums/Permission';

export default function DevelopersQueues({ stageId }: { stageId?: string }): JSX.Element {
    const { t } = useLocale();
    const q = t.queues;

    const tabs = useMemo<BackendQueueTab[]>(
        () => [
            {
                id: 'assessment',
                label: q.assessment,
                description: q.assessmentDesc,
                endpoint: requestsRoutes.api.base(),
                queryKey: 'dev-assessment',
                status: 'UNDER_ASSESSMENT',
                emptyTitle: q.assessmentEmptyTitle,
                emptyDescription: q.assessmentEmptyDesc,
                requiredPermissions: [Permission.REQUESTS_ASSESS_TECHNICAL],
                actions: [
                    {
                        label: q.assess,
                        modal: 'assess',
                        variant: 'default',
                        whenStatuses: ['UNDER_ASSESSMENT', 'PENDING_TECH_REVIEW'],
                        requiredPermissions: [Permission.REQUESTS_ASSESS_TECHNICAL],
                    },
                ],
            },
            {
                id: 'development-plan',
                label: q.developmentPlan,
                description: q.developmentPlanDesc,
                endpoint: requestsRoutes.api.developmentPlan(),
                queryKey: 'development-plan',
                emptyTitle: q.developmentPlanEmptyTitle,
                emptyDescription: q.developmentPlanEmptyDesc,
                requiredPermissions: [Permission.REQUESTS_ASSESS_TECHNICAL, Permission.REQUESTS_IMPLEMENT],
                actions: [
                    {
                        label: q.schedule,
                        modal: 'schedule-development',
                        variant: 'outline',
                        whenStatuses: ['APPROVED_FOR_PLANNING', 'PLANNED'],
                        requiredPermissions: [Permission.REQUESTS_ASSESS_TECHNICAL],
                    },
                    {
                        label: q.startDev,
                        directAction: 'start-development',
                        variant: 'default',
                        whenStatuses: ['PLANNED'],
                        requiredPermissions: [Permission.REQUESTS_IMPLEMENT],
                    },
                    {
                        label: q.completeQa,
                        modal: 'complete-development',
                        variant: 'default',
                        whenStatuses: ['IN_PROGRESS'],
                        requiredPermissions: [Permission.REQUESTS_IMPLEMENT],
                    },
                ],
            },
            {
                id: 'in-progress',
                label: q.inDevelopment,
                description: q.inDevelopmentDesc,
                endpoint: requestsRoutes.api.base(),
                queryKey: 'dev-active',
                status: 'IN_PROGRESS',
                emptyTitle: q.inDevelopmentEmptyTitle,
                emptyDescription: q.inDevelopmentEmptyDesc,
                requiredPermissions: [Permission.REQUESTS_IMPLEMENT, Permission.REQUESTS_ASSESS_TECHNICAL],
                actions: [
                    {
                        label: q.completeQa,
                        modal: 'complete-development',
                        variant: 'default',
                        whenStatuses: ['IN_PROGRESS'],
                        requiredPermissions: [Permission.REQUESTS_IMPLEMENT],
                    },
                ],
            },
        ],
        [q]
    );

    return <BackendQueueView title={q.devTitle} description={q.devDescription} tabs={tabs} initialTabId={stageId} />;
}
