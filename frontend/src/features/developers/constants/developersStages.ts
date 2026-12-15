import { Code, Gauge, Play, Send } from 'lucide-react';

import { is, join, labelOf, pick, text } from '@/features/requests/functions/workflowStageHelpers';
import { sprintOptions } from '@/features/requests/constants/workflowOptions';
import type { WorkflowChoice, WorkflowCondition, WorkflowStage } from '@/features/requests/types/WorkflowStage';

import { developerOptions, effortUnitOptions, feasibilityOptions, reproducibilityOptions, severityOptions } from './developersOptions';

const isDefect: WorkflowCondition = (_values, context) => context.request.type === 'defect';

const assessment: WorkflowStage = {
    id: 'assessment',
    storyId: 'US-11',
    title: 'Technical Assessment',
    navTitle: 'Assessment',
    description: 'Assess the technical scope, feasibility, reproducibility and effort so the request can be evaluated for implementation.',
    actorRole: 'Tech Lead',
    icon: Gauge,
    tone: 'violet',
    actionLabel: 'Assess',
    queueTitle: 'Waiting for assessment',
    emptyDescription: 'Every request under assessment has been assessed. Next step is prioritization.',
    isInQueue: (request, data) => request.status === 'under_assessment' && !data.assessment,
    idleLabel: 'Submit assessment',
    fields: [
        {
            kind: 'select',
            name: 'reproducibility',
            label: 'Reproducibility',
            options: reproducibilityOptions,
            placeholder: 'Select an option',
            required: isDefect,
            showWhen: isDefect,
        },
        { kind: 'select', name: 'severity', label: 'Confirmed severity', options: severityOptions, placeholder: 'Select severity', required: isDefect, showWhen: isDefect },
        { kind: 'select', name: 'feasibility', label: 'Technical feasibility', options: feasibilityOptions, placeholder: 'Select an option', required: true },
        { kind: 'number', name: 'estimatedEffort', label: 'Estimated effort', min: 0, placeholder: '0', required: true },
        { kind: 'select', name: 'effortUnit', label: 'Effort unit', options: effortUnitOptions, placeholder: 'Select a unit', required: true },
        { kind: 'textarea', name: 'technicalImpact', label: 'Technical impact', rows: 3, required: true, placeholder: 'Which modules, data or integrations are affected?' },
        { kind: 'textarea', name: 'dependencies', label: 'Dependencies', rows: 2, placeholder: 'Other teams, releases or systems this relies on' },
        { kind: 'textarea', name: 'technicalRisks', label: 'Technical risks', rows: 2, placeholder: 'What could go wrong?' },
        { kind: 'textarea', name: 'assessmentNotes', label: 'Assessment notes', rows: 2 },
    ],
    resolve: (values) => ({
        status: 'under_assessment',
        owner: 'tech',
        action: 'status_changed',
        label: 'Submit assessment',
        tone: 'primary',
        hint: 'Stays Under Assessment until the prioritization decision.',
        comment: join(
            `Technical assessment: ${labelOf(feasibilityOptions, values.feasibility).toLowerCase() || 'recorded'}`,
            values.estimatedEffort ? `${String(values.estimatedEffort)} ${labelOf(effortUnitOptions, values.effortUnit).toLowerCase()}` : null,
            text(values, 'assessmentNotes')
        ),
    }),
};

const startDevelopment: WorkflowChoice = {
    value: 'start_development',
    label: 'Start development',
    description: 'Assign it and move it to In Progress.',
    icon: Play,
    tone: 'blue',
};
const sendToQa: WorkflowChoice = {
    value: 'send_to_qa',
    label: 'Send to QA',
    description: 'Hand it over for testing.',
    icon: Send,
    tone: 'violet',
};

const development: WorkflowStage = {
    id: 'development',
    storyId: 'US-14',
    title: 'Development',
    navTitle: 'Development',
    description: 'Manage implementation details and hand completed requests over to QA so changes can be verified.',
    actorRole: 'Developer',
    icon: Code,
    tone: 'blue',
    actionLabel: 'Update',
    queueTitle: 'In development',
    emptyDescription: 'Nothing is waiting for development.',
    isInQueue: (request) => request.status === 'ready_for_dev' || request.status === 'in_progress',
    idleLabel: 'Submit',
    fields: [
        {
            kind: 'radio',
            name: 'action',
            label: 'Action',
            required: true,
            choices: ({ request }) => (request.status === 'ready_for_dev' ? [startDevelopment] : [sendToQa]),
        },
        {
            kind: 'combobox',
            name: 'developerId',
            label: 'Assigned developer',
            options: developerOptions,
            placeholder: 'Search developers',
            emptyMessage: 'No developers found',
            required: true,
        },
        { kind: 'select', name: 'sprintId', label: 'Sprint', options: sprintOptions, placeholder: 'Select a sprint', required: true },
        { kind: 'text', name: 'pullRequestUrl', label: 'Pull request URL', inputType: 'url', placeholder: 'https://github.com/…', width: 'full' },
        { kind: 'textarea', name: 'developmentNotes', label: 'Development notes', rows: 3 },
        {
            kind: 'checkbox',
            name: 'codeReviewCompleted',
            label: 'Code review',
            checkboxLabel: 'Code review has been completed',
            required: true,
            showWhen: is('action', 'send_to_qa'),
            width: 'full',
        },
        { kind: 'textarea', name: 'qaHandoverNotes', label: 'QA handover notes', rows: 3, placeholder: 'How should QA test this?', showWhen: is('action', 'send_to_qa') },
    ],
    defaults: ({ request, data }) => ({
        action: request.status === 'ready_for_dev' ? 'start_development' : 'send_to_qa',
        ...pick(data.development, ['developerId', 'sprintId', 'developmentNotes', 'pullRequestUrl']),
    }),
    resolve: (values) => {
        if (values.action === 'start_development') {
            return {
                status: 'in_progress',
                owner: 'dev',
                action: 'assigned',
                label: 'Start development',
                tone: 'primary',
                comment: join(`Assigned to ${labelOf(developerOptions, values.developerId) || 'a developer'}`, labelOf(sprintOptions, values.sprintId), text(values, 'developmentNotes')),
            };
        }
        if (values.action === 'send_to_qa') {
            return {
                status: 'testing',
                owner: 'qa',
                action: 'status_changed',
                label: 'Send to QA',
                tone: 'primary',
                comment: join('Code review completed. Sent to QA', text(values, 'qaHandoverNotes')),
            };
        }
        return null;
    },
};

/** Developer stages, in tab order. */
export const developersStages: WorkflowStage[] = [assessment, development];
