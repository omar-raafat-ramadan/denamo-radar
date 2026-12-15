'use client';

import type { JSX } from 'react';

import type { BackendQueueTab } from '@/features/requests/components/workflow/BackendQueueView';
import BackendQueueView from '@/features/requests/components/workflow/BackendQueueView';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';
import { Permission } from '@/modules/auth/enums/Permission';

const tabs: BackendQueueTab[] = [
    {
        id: 'qa-queue',
        label: 'QA Queue',
        description: 'Completed development items handed over to QA for testing.',
        endpoint: requestsRoutes.api.qaQueue(),
        queryKey: 'qa-queue',
        emptyTitle: 'QA queue is empty',
        emptyDescription: 'Requests handed over from development will appear here.',
        requiredPermissions: [Permission.REQUESTS_TEST],
        actions: [
            {
                label: 'Pass QA',
                modal: 'qa-pass',
                variant: 'default',
                whenStatuses: ['IN_QA'],
                requiredPermissions: [Permission.REQUESTS_TEST],
            },
            {
                label: 'Fail QA',
                modal: 'qa-fail',
                variant: 'outline',
                whenStatuses: ['IN_QA'],
                requiredPermissions: [Permission.REQUESTS_TEST],
            },
            {
                label: 'Decline Defect',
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
        label: 'Defect Review',
        description: 'Submitted defects awaiting technical review that QA can validate or decline.',
        endpoint: requestsRoutes.api.base(),
        queryKey: 'qa-defect-review',
        status: 'PENDING_TECH_REVIEW',
        type: 'DEFECT',
        emptyTitle: 'No defects pending review',
        emptyDescription: 'Defects in Pending Tech Review will appear here.',
        requiredPermissions: [Permission.REQUESTS_TEST],
        actions: [
            {
                label: 'Decline Defect',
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
        label: 'Pending UAT',
        description: 'Requests awaiting Business User Acceptance Testing sign-off.',
        endpoint: requestsRoutes.api.uatQueue(),
        queryKey: 'uat-queue',
        emptyTitle: 'No requests in UAT',
        emptyDescription: 'Requests that pass QA will appear here for Business UAT.',
        requiredPermissions: [Permission.REQUESTS_UAT, Permission.REQUESTS_TRIAGE_PRODUCT],
        actions: [
            {
                label: 'Approve UAT',
                modal: 'uat-approve',
                variant: 'default',
                whenStatuses: ['PENDING_UAT'],
                requiredPermissions: [Permission.REQUESTS_UAT, Permission.REQUESTS_TRIAGE_PRODUCT],
            },
            {
                label: 'Reject UAT',
                modal: 'uat-reject',
                variant: 'outline',
                whenStatuses: ['PENDING_UAT'],
                requiredPermissions: [Permission.REQUESTS_UAT, Permission.REQUESTS_TRIAGE_PRODUCT],
            },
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
