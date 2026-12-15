'use client';

import type { JSX } from 'react';
import { useMemo } from 'react';

import type { BackendQueueTab } from '@/features/requests/components/workflow/BackendQueueView';
import BackendQueueView from '@/features/requests/components/workflow/BackendQueueView';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';
import { useLocale } from '@/i18n/LocaleProvider';
import { Permission } from '@/modules/auth/enums/Permission';

export default function QaQueues({ stageId }: { stageId?: string }): JSX.Element {
    const { t } = useLocale();
    const q = t.queues;

    const tabs = useMemo<BackendQueueTab[]>(
        () => [
    {
        id: 'qa-queue',
        label: q.qaQueue,
        description: q.qaQueueDesc,
        endpoint: requestsRoutes.api.qaQueue(),
        queryKey: 'qa-queue',
        emptyTitle: q.qaEmptyTitle,
        emptyDescription: q.qaEmptyDesc,
        requiredPermissions: [Permission.REQUESTS_TEST],
        actions: [
            {
                label: q.passQa,
                modal: 'qa-pass',
                variant: 'default',
                whenStatuses: ['IN_QA'],
                requiredPermissions: [Permission.REQUESTS_TEST],
            },
            {
                label: q.failQa,
                modal: 'qa-fail',
                variant: 'outline',
                whenStatuses: ['IN_QA'],
                requiredPermissions: [Permission.REQUESTS_TEST],
            },
            {
                label: q.declineDefect,
                modal: 'decline',
                variant: 'destructive',
                whenStatuses: ['IN_QA'],
                when: (request) => request.type === 'DEFECT',
                requiredPermissions: [Permission.REQUESTS_TEST],
            },
        ],
    },
    {
        id: 'defect-triage',
        label: q.defectReview,
        description: q.defectReviewDesc,
        endpoint: requestsRoutes.api.base(),
        queryKey: 'qa-defect-review',
        status: 'PENDING_TECH_REVIEW',
        type: 'DEFECT',
        emptyTitle: q.defectReviewEmptyTitle,
        emptyDescription: q.defectReviewEmptyDesc,
        requiredPermissions: [Permission.REQUESTS_TEST],
        actions: [
            {
                label: q.declineDefect,
                modal: 'decline',
                variant: 'destructive',
                whenStatuses: ['PENDING_TECH_REVIEW', 'UNDER_ASSESSMENT'],
                when: (request) => request.type === 'DEFECT',
                requiredPermissions: [Permission.REQUESTS_TEST],
            },
        ],
    },
    {
        id: 'uat-queue',
        label: q.pendingUat,
        description: q.pendingUatDesc,
        endpoint: requestsRoutes.api.uatQueue(),
        queryKey: 'uat-queue',
        emptyTitle: q.uatEmptyTitle,
        emptyDescription: q.uatEmptyDesc,
        requiredPermissions: [Permission.REQUESTS_UAT, Permission.REQUESTS_TRIAGE_PRODUCT],
        actions: [
            {
                label: q.approveUat,
                modal: 'uat-approve',
                variant: 'default',
                whenStatuses: ['PENDING_UAT'],
                requiredPermissions: [Permission.REQUESTS_UAT, Permission.REQUESTS_TRIAGE_PRODUCT],
            },
            {
                label: q.rejectUat,
                modal: 'uat-reject',
                variant: 'outline',
                whenStatuses: ['PENDING_UAT'],
                requiredPermissions: [Permission.REQUESTS_UAT, Permission.REQUESTS_TRIAGE_PRODUCT],
            },
        ],
    },
        ],
        [q]
    );

    return (
        <BackendQueueView
            title={q.qaTitle}
            description={q.qaDescription}
            tabs={tabs}
            initialTabId={stageId}
        />
    );
}
