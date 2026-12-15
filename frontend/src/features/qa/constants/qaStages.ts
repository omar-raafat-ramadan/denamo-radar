import { CircleCheck, CircleX, FlaskConical, ShieldCheck, UserCheck } from 'lucide-react';

import { asStrings, is, join, labelOf, text } from '@/features/requests/functions/workflowStageHelpers';
import type { WorkflowContext, WorkflowStage } from '@/features/requests/types/WorkflowStage';
import { getReasonOptions } from '@/features/rejection_reasons/functions/mockReasonStore';

import { fallbackAcceptanceCriteria, testEnvironmentOptions } from './qaOptions';

function acceptanceCriteria({ data }: WorkflowContext): string[] {
    const recorded = asStrings(data.readiness?.acceptanceCriteria);
    return recorded.length > 0 ? recorded : fallbackAcceptanceCriteria;
}

const qa: WorkflowStage = {
    id: 'qa',
    storyId: 'US-15',
    title: 'QA Verification',
    navTitle: 'QA',
    description: 'Test the implemented changes against the acceptance criteria and regression requirements before business UAT.',
    actorRole: 'QA Engineer',
    icon: FlaskConical,
    tone: 'violet',
    actionLabel: 'Verify',
    queueTitle: 'Waiting for QA',
    emptyDescription: 'Nothing is waiting for QA verification.',
    isInQueue: (request) => request.status === 'testing',
    idleLabel: 'Submit QA result',
    attachmentCategory: 'evidence',
    fields: [
        { kind: 'select', name: 'testEnvironment', label: 'Test environment', options: testEnvironmentOptions, placeholder: 'Select an environment', required: true },
        { kind: 'radio', name: 'regressionResult', label: 'Regression test result', variant: 'pill', required: true, choices: [{ value: 'passed', label: 'Passed' }, { value: 'failed', label: 'Failed' }] },
        {
            kind: 'checklist',
            name: 'acceptanceCriteriaResults',
            label: 'Acceptance criteria results',
            items: acceptanceCriteria,
            description: 'Tick every criterion that passed.',
            requireAll: is('qaResult', 'passed'),
        },
        {
            kind: 'radio',
            name: 'qaResult',
            label: 'QA result',
            required: true,
            choices: ({ request }) => [
                { value: 'passed', label: 'Passed', description: 'Move to business UAT.', icon: CircleCheck, tone: 'green' },
                { value: 'failed', label: 'Failed', description: 'Send back to development.', icon: CircleX, tone: 'red' },
                ...(request.type === 'defect'
                    ? [{ value: 'declined', label: 'Declined defect', description: 'Not a defect, close it.', icon: ShieldCheck, tone: 'amber' as const }]
                    : []),
            ],
        },
        { kind: 'textarea', name: 'failureDescription', label: 'Failure description', rows: 3, required: true, showWhen: is('qaResult', 'failed'), placeholder: 'What failed and how can developers reproduce it?' },
        { kind: 'select', name: 'reasonId', label: 'Decline reason', options: () => getReasonOptions('defect_decline'), placeholder: 'Select a reason', required: true, showWhen: is('qaResult', 'declined') },
        { kind: 'file', name: 'testEvidence', label: 'Test evidence', title: 'Upload screenshots, recordings or test reports' },
        { kind: 'textarea', name: 'qaNotes', label: 'QA notes', rows: 2 },
    ],
    validate: (values): Record<string, string> =>
        values.qaResult === 'passed' && values.regressionResult === 'failed' ? { regressionResult: 'Regression must pass before QA can pass.' } : {},
    resolve: (values) => {
        if (values.qaResult === 'passed') {
            return { status: 'pending_uat', owner: 'requester', action: 'approved', label: 'Pass QA', tone: 'success', comment: join('QA passed. Ready for business UAT', text(values, 'qaNotes')) };
        }
        if (values.qaResult === 'failed') {
            return {
                status: 'in_progress',
                owner: 'dev',
                action: 'rejected',
                label: 'Send back to development',
                tone: 'danger',
                comment: join('QA failed', text(values, 'failureDescription')),
            };
        }
        if (values.qaResult === 'declined') {
            return {
                status: 'declined',
                owner: 'requester',
                action: 'rejected',
                label: 'Decline defect',
                tone: 'danger',
                comment: join(labelOf(getReasonOptions('defect_decline', { includeInactive: true }), values.reasonId), text(values, 'qaNotes')),
            };
        }
        return null;
    },
};

const uat: WorkflowStage = {
    id: 'uat',
    storyId: 'US-16',
    title: 'Business UAT',
    navTitle: 'UAT',
    description: 'Verify that the delivered functionality satisfies the original business requirement, then approve it for release or return it for rework.',
    actorRole: 'Requester',
    icon: UserCheck,
    tone: 'violet',
    actionLabel: 'Review',
    queueTitle: 'Waiting for business UAT',
    emptyDescription: 'Nothing is waiting for business acceptance.',
    isInQueue: (request) => request.status === 'pending_uat',
    idleLabel: 'Submit UAT result',
    attachmentCategory: 'evidence',
    fields: [
        {
            kind: 'radio',
            name: 'uatResult',
            label: 'UAT result',
            required: true,
            choices: [
                { value: 'passed', label: 'Passed', description: 'Ready for release.', icon: CircleCheck, tone: 'green' },
                { value: 'failed', label: 'Failed', description: 'Return it for rework.', icon: CircleX, tone: 'red' },
            ],
        },
        { kind: 'textarea', name: 'businessFeedback', label: 'Business feedback', rows: 3, required: is('uatResult', 'failed'), placeholder: 'What does not meet the requirement?' },
        { kind: 'file', name: 'uatEvidence', label: 'UAT evidence', title: 'Upload screenshots or recordings' },
        { kind: 'textarea', name: 'comments', label: 'Additional comments', rows: 2 },
    ],
    resolve: (values) => {
        if (values.uatResult === 'passed') {
            return { status: 'ready_for_release', owner: 'tech', action: 'approved', label: 'Approve for release', tone: 'success', comment: join('UAT passed', text(values, 'comments')) };
        }
        if (values.uatResult === 'failed') {
            return {
                status: 'in_progress',
                owner: 'dev',
                action: 'rejected',
                label: 'Return for rework',
                tone: 'danger',
                comment: join('UAT failed', text(values, 'businessFeedback')),
            };
        }
        return null;
    },
};

/** QA stages, in tab order. */
export const qaStages: WorkflowStage[] = [qa, uat];
