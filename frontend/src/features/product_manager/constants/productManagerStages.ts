import { Clock3, CircleCheck, CircleX, Filter, Flag, ListChecks } from 'lucide-react';

import { mockRequests } from '@/features/requests/constants/mockRequests';
import { is, isNot, join, labelOf, asStrings, text } from '@/features/requests/functions/workflowStageHelpers';
import { gearModuleSelectOptions, sprintOptions, yesNoChoices } from '@/features/requests/constants/workflowOptions';
import type { WorkflowContext, WorkflowOption, WorkflowStage } from '@/features/requests/types/WorkflowStage';
import { getReasonOptions } from '@/features/rejection_reasons/functions/mockReasonStore';

import { assignedTeamOptions, definitionOfReadyItems, priorityOptions } from './productManagerOptions';

function duplicateOptions({ request }: WorkflowContext): WorkflowOption[] {
    return mockRequests
        .filter((item) => item.id !== request.id)
        .map((item) => ({ id: item.id, label: `${item.trackingId} · ${item.title}` }));
}

const triage: WorkflowStage = {
    id: 'triage',
    storyId: 'US-10',
    title: 'Product Triage',
    navTitle: 'Triage',
    description: 'Review incoming requests, check they are complete and spot duplicates so valid requests reach the right technical team.',
    actorRole: 'Product Manager',
    icon: Filter,
    tone: 'orange',
    actionLabel: 'Triage',
    queueTitle: 'Waiting for triage',
    emptyDescription: 'No requests are waiting for triage right now.',
    isInQueue: (request) => request.status === 'pending_tech_review',
    idleLabel: 'Submit triage',
    fields: [
        { kind: 'radio', name: 'isComplete', label: 'Request completeness', choices: yesNoChoices, variant: 'pill', required: true },
        { kind: 'select', name: 'confirmedModule', label: 'Confirmed Gear module', options: gearModuleSelectOptions, placeholder: 'Select a module', required: true },
        { kind: 'radio', name: 'isDuplicate', label: 'Duplicate request?', choices: yesNoChoices, variant: 'pill', required: true },
        {
            kind: 'combobox',
            name: 'duplicateRequestId',
            label: 'Existing request',
            options: duplicateOptions,
            placeholder: 'Search by tracking ID or title',
            emptyMessage: 'No requests found',
            required: true,
            showWhen: is('isDuplicate', 'yes'),
            width: 'full',
        },
        {
            kind: 'select',
            name: 'decision',
            label: 'Decision',
            options: [
                { id: 'proceed', label: 'Proceed to assessment' },
                { id: 'decline', label: 'Decline' },
            ],
            placeholder: 'Select a decision',
            required: true,
        },
        {
            kind: 'select',
            name: 'assignedTeamId',
            label: 'Assigned team',
            options: assignedTeamOptions,
            placeholder: 'Select a team',
            required: true,
            showWhen: is('decision', 'proceed'),
        },
        {
            kind: 'select',
            name: 'reasonId',
            label: 'Decline reason',
            options: () => getReasonOptions('feature_decline'),
            placeholder: 'Select a reason',
            required: true,
            showWhen: is('decision', 'decline'),
        },
        { kind: 'textarea', name: 'triageNotes', label: 'Triage notes', rows: 3, placeholder: 'Anything the next team should know?' },
    ],
    defaults: ({ request }) => ({ confirmedModule: request.gearModule }),
    resolve: (values) => {
        if (values.decision === 'proceed') {
            return {
                status: 'under_assessment',
                owner: 'analyst',
                action: 'approved',
                label: 'Proceed to assessment',
                tone: 'primary',
                comment: join(`Assigned to ${labelOf(assignedTeamOptions, values.assignedTeamId) || 'the selected team'}`, text(values, 'triageNotes')),
            };
        }
        if (values.decision === 'decline') {
            return {
                status: 'declined',
                owner: 'requester',
                action: 'rejected',
                label: 'Decline request',
                tone: 'danger',
                comment: join(labelOf(getReasonOptions('feature_decline', { includeInactive: true }), values.reasonId), text(values, 'triageNotes')),
            };
        }
        return null;
    },
};

const prioritization: WorkflowStage = {
    id: 'prioritization',
    storyId: 'US-12',
    title: 'Prioritization',
    navTitle: 'Prioritization',
    description: 'Prioritize assessed requests and decide whether to plan, defer or decline them so Technology resources go where they matter.',
    actorRole: 'Product Manager',
    icon: Flag,
    tone: 'amber',
    actionLabel: 'Prioritize',
    queueTitle: 'Waiting for a prioritization decision',
    emptyDescription: 'No assessed requests are waiting for a decision.',
    isInQueue: (request, data) => request.status === 'under_assessment' && Boolean(data.assessment),
    idleLabel: 'Submit decision',
    fields: [
        {
            kind: 'radio',
            name: 'decision',
            label: 'Decision',
            required: true,
            choices: [
                { value: 'approve', label: 'Approve for planning', description: 'Add it to the plan.', icon: CircleCheck, tone: 'green' },
                { value: 'defer', label: 'Defer', description: 'Revisit it later.', icon: Clock3, tone: 'amber' },
                { value: 'decline', label: 'Decline', description: 'Close it with a reason.', icon: CircleX, tone: 'red' },
            ],
        },
        { kind: 'select', name: 'priority', label: 'Priority', options: priorityOptions, placeholder: 'Select a priority', required: true, showWhen: is('decision', 'approve') },
        { kind: 'select', name: 'targetSprint', label: 'Target sprint', options: sprintOptions, placeholder: 'Select a sprint', showWhen: is('decision', 'approve') },
        { kind: 'date', name: 'targetDeliveryDate', label: 'Target delivery date', placeholder: 'Pick a date', showWhen: is('decision', 'approve') },
        {
            kind: 'textarea',
            name: 'decisionReason',
            label: 'Decision reason',
            rows: 3,
            required: true,
            placeholder: 'Explain why this is deferred or declined.',
            showWhen: isNot('decision', 'approve'),
        },
        { kind: 'textarea', name: 'comments', label: 'Comments', rows: 2 },
    ],
    resolve: (values) => {
        if (values.decision === 'approve') {
            return {
                status: 'planned',
                owner: 'analyst',
                action: 'approved',
                label: 'Approve for planning',
                tone: 'success',
                comment: join(`Priority ${labelOf(priorityOptions, values.priority) || 'set'}`, labelOf(sprintOptions, values.targetSprint), text(values, 'comments')),
            };
        }
        if (values.decision === 'defer') {
            return {
                status: 'deferred',
                owner: 'tech',
                action: 'status_changed',
                label: 'Defer request',
                tone: 'primary',
                comment: join('Deferred', text(values, 'decisionReason'), text(values, 'comments')),
            };
        }
        if (values.decision === 'decline') {
            return {
                status: 'declined',
                owner: 'requester',
                action: 'rejected',
                label: 'Decline request',
                tone: 'danger',
                comment: join(text(values, 'decisionReason'), text(values, 'comments')),
            };
        }
        return null;
    },
};

const readiness: WorkflowStage = {
    id: 'readiness',
    storyId: 'US-13',
    title: 'Requirements Readiness',
    navTitle: 'Readiness',
    description: 'Finalize the story, acceptance criteria and dependencies so Engineering has everything it needs to start.',
    actorRole: 'Product Manager',
    icon: ListChecks,
    tone: 'sky',
    actionLabel: 'Prepare',
    queueTitle: 'Waiting for requirements',
    emptyDescription: 'No planned requests need requirements right now.',
    isInQueue: (request) => request.status === 'planned',
    idleLabel: 'Mark ready for development',
    attachmentCategory: 'supporting',
    fields: [
        { kind: 'textarea', name: 'finalDescription', label: 'Final story / bug description', rows: 4, required: true, placeholder: 'As a …, I want …, so that …' },
        { kind: 'list', name: 'acceptanceCriteria', label: 'Acceptance criteria', itemLabel: 'criterion', required: true, placeholder: 'Given … when … then …' },
        { kind: 'textarea', name: 'dependencies', label: 'Dependencies', rows: 2 },
        { kind: 'file', name: 'attachments', label: 'Supporting documents', title: 'Upload specs, mock-ups or other documents' },
        {
            kind: 'checklist',
            name: 'definitionOfReady',
            label: 'Definition of Ready',
            items: definitionOfReadyItems,
            requireAll: true,
            description: 'Every item must be checked before Engineering can start.',
        },
        { kind: 'textarea', name: 'notes', label: 'Additional notes', rows: 2 },
    ],
    defaults: () => ({ acceptanceCriteria: [''], definitionOfReady: [] }),
    resolve: (values) => ({
        status: 'ready_for_dev',
        owner: 'dev',
        action: 'status_changed',
        label: 'Mark ready for development',
        tone: 'success',
        comment: join(`Definition of Ready complete with ${asStrings(values.acceptanceCriteria).length} acceptance criteria`, text(values, 'notes')),
    }),
};

/** Product Manager stages, in tab order. */
export const productManagerStages: WorkflowStage[] = [triage, prioritization, readiness];
