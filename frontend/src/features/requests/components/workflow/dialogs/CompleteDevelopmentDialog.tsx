'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import TextInput from '@/components/ui/TextInput';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { Request } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';

import {
    NATIVE_TEXTAREA_CLASS,
    WorkflowCheckbox,
    WorkflowField,
    WorkflowFormDialog,
} from './WorkflowDialogPrimitives';

type CompleteDevelopmentDialogProps = {
    request: Request | RequestDetails;
    action: ReturnType<typeof useRequestWorkflowActions>['completeDevelopment'];
    onClose: () => void;
};

export default function CompleteDevelopmentDialog({
    request,
    action,
    onClose,
}: CompleteDevelopmentDialogProps): JSX.Element {
    const detail = request as Partial<RequestDetails>;

    const [implCompleted, setImplCompleted] = useState(true);
    const [reviewCompleted, setReviewCompleted] = useState(true);
    const [pullRequestUrl, setPullRequestUrl] = useState(detail.pullRequestUrl ?? '');
    const [implementationNotes, setImplementationNotes] = useState(detail.implementationNotes ?? '');
    const [codeReviewNotes, setCodeReviewNotes] = useState(detail.codeReviewNotes ?? '');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate(
            {
                implementationCompleted: implCompleted,
                codeReviewCompleted: reviewCompleted,
                ...(pullRequestUrl.trim() ? { pullRequestUrl: pullRequestUrl.trim() } : {}),
                ...(implementationNotes.trim() ? { implementationNotes: implementationNotes.trim() } : {}),
                ...(codeReviewNotes.trim() ? { codeReviewNotes: codeReviewNotes.trim() } : {}),
            },
            { onSuccess: onClose }
        );
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            size="lg"
            title="Complete Development & Handover to QA"
            description="Confirm implementation and code review are complete to move this request to In QA."
            onSubmit={handleSubmit}
            submitLabel="Handover to QA"
            isPending={action.isPending}
            submitDisabled={!implCompleted || !reviewCompleted}
        >
            <WorkflowCheckbox
                label="Implementation completed *"
                checked={implCompleted}
                onChange={setImplCompleted}
                required
            />
            <WorkflowCheckbox
                label="Code review completed *"
                checked={reviewCompleted}
                onChange={setReviewCompleted}
                required
            />
            <WorkflowField label="Pull Request URL">
                <TextInput
                    type="url"
                    value={pullRequestUrl}
                    onChange={(e) => setPullRequestUrl(e.target.value)}
                    placeholder="https://github.com/org/repo/pull/123"
                />
            </WorkflowField>
            <WorkflowField label="Implementation Notes for QA">
                <textarea
                    rows={3}
                    value={implementationNotes}
                    onChange={(e) => setImplementationNotes(e.target.value)}
                    placeholder="Summary of changes and how QA should verify…"
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label="Code Review Notes">
                <textarea
                    rows={2}
                    value={codeReviewNotes}
                    onChange={(e) => setCodeReviewNotes(e.target.value)}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
