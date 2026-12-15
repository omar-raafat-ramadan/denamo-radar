import dayjs from 'dayjs';
import { CircleCheck, CircleX, Rocket, ShieldCheck } from 'lucide-react';

import { appConfig } from '@/config/appConfig';
import { is, join, text } from '@/features/requests/functions/workflowStageHelpers';
import { yesNoChoices } from '@/features/requests/constants/workflowOptions';
import type { WorkflowStage } from '@/features/requests/types/WorkflowStage';

const release: WorkflowStage = {
    id: 'release',
    storyId: 'US-17',
    title: 'Production Release',
    navTitle: 'Release',
    description: 'Authorize and record production deployments so approved changes become available to business users.',
    actorRole: 'Head of Technology',
    icon: Rocket,
    tone: 'green',
    actionLabel: 'Release',
    queueTitle: 'Waiting for release',
    emptyDescription: 'Nothing is waiting for a production release.',
    isInQueue: (request) => request.status === 'ready_for_release',
    idleLabel: 'Submit release decision',
    fields: [
        {
            kind: 'radio',
            name: 'releaseApproved',
            label: 'Release approval',
            required: true,
            choices: [
                { value: 'approve', label: 'Approve', description: 'Authorize the production release.', icon: CircleCheck, tone: 'green' },
                { value: 'reject', label: 'Reject', description: 'Send it back to development.', icon: CircleX, tone: 'red' },
            ],
        },
        { kind: 'text', name: 'releaseVersion', label: 'Release version', placeholder: 'v2.15.0', required: true, showWhen: is('releaseApproved', 'approve') },
        { kind: 'date', name: 'releaseDate', label: 'Release date', placeholder: 'Pick a date and time', showTime: true, required: true, showWhen: is('releaseApproved', 'approve') },
        {
            kind: 'textarea',
            name: 'releaseNotes',
            label: 'Release notes',
            rows: 3,
            required: is('releaseApproved', 'approve'),
            placeholder: 'What changed for users?',
        },
        {
            kind: 'checkbox',
            name: 'deploymentCompleted',
            label: 'Deployment',
            checkboxLabel: 'Deployment to production is completed',
            required: true,
            showWhen: is('releaseApproved', 'approve'),
            width: 'full',
        },
    ],
    defaults: ({ details }) => (details?.release ? { releaseVersion: details.release.version, releaseDate: new Date(details.release.releaseDate) } : {}),
    applyToDetails: (details, values) =>
        values.releaseApproved === 'approve' && values.releaseDate instanceof Date
            ? { ...details, release: { version: text(values, 'releaseVersion'), releaseDate: values.releaseDate.toISOString(), notes: text(values, 'releaseNotes') || null } }
            : details,
    resolve: (values) => {
        if (values.releaseApproved === 'approve') {
            return {
                status: 'released',
                owner: 'tech',
                action: 'released',
                label: 'Authorize release',
                tone: 'success',
                comment: join(`Release ${text(values, 'releaseVersion')} deployed to production`, text(values, 'releaseNotes')),
            };
        }
        if (values.releaseApproved === 'reject') {
            return {
                status: 'in_progress',
                owner: 'dev',
                action: 'rejected',
                label: 'Reject release',
                tone: 'danger',
                hint: 'A rejected release goes back to development.',
                comment: join('Release rejected', text(values, 'releaseNotes')),
            };
        }
        return null;
    },
};

const closure: WorkflowStage = {
    id: 'closure',
    storyId: 'US-18',
    title: 'Request Closure',
    navTitle: 'Closure',
    description: 'Verify the deployed functionality in production so the request can be officially closed.',
    actorRole: 'Technology team',
    icon: ShieldCheck,
    tone: 'green',
    actionLabel: 'Verify',
    queueTitle: 'Waiting for production verification',
    emptyDescription: 'Nothing is waiting to be verified in production.',
    isInQueue: (request) => request.status === 'released',
    idleLabel: 'Submit verification',
    attachmentCategory: 'evidence',
    fields: [
        { kind: 'radio', name: 'productionVerified', label: 'Production verified', variant: 'pill', required: true, choices: yesNoChoices },
        { kind: 'readonly', name: 'releaseVersion', label: 'Release version', value: ({ details }) => details?.release?.version ?? 'Not recorded' },
        {
            kind: 'readonly',
            name: 'releaseDate',
            label: 'Release date',
            value: ({ details }) => (details?.release ? dayjs(details.release.releaseDate).format(appConfig.formatter.date) : 'Not recorded'),
        },
        { kind: 'textarea', name: 'verificationNotes', label: 'Verification notes', rows: 3, required: is('productionVerified', 'no'), placeholder: 'What did you check in production?' },
        { kind: 'file', name: 'verificationEvidence', label: 'Verification evidence', title: 'Upload screenshots or recordings' },
    ],
    validate: (values, { details }): Record<string, string> =>
        values.productionVerified === 'yes' && !details?.release ? { productionVerified: 'Record the release version and date before closing this request.' } : {},
    resolve: (values) => {
        if (values.productionVerified === 'yes') {
            return { status: 'closed', owner: 'requester', action: 'status_changed', label: 'Verify and close request', tone: 'success', comment: join('Verified in production', text(values, 'verificationNotes')) };
        }
        if (values.productionVerified === 'no') {
            return {
                status: 'released',
                owner: 'tech',
                action: 'status_changed',
                label: 'Save verification result',
                tone: 'primary',
                hint: 'Stays Released until production is verified.',
                comment: join('Production verification failed', text(values, 'verificationNotes')),
            };
        }
        return null;
    },
};

/** Release stages, in tab order. */
export const releaseStages: WorkflowStage[] = [release, closure];
