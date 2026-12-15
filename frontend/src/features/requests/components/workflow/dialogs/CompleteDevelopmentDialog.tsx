'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import TextInput from '@/components/ui/TextInput';
import { useLocale } from '@/i18n/LocaleProvider';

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
    const { t } = useLocale();
    const d = t.dialogs;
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
            title={d.completeTitle}
            description={d.completeDesc}
            onSubmit={handleSubmit}
            submitLabel={d.completeSubmit}
            isPending={action.isPending}
            submitDisabled={!implCompleted || !reviewCompleted}
        >
            <WorkflowCheckbox
                label={d.implementationCompleted}
                checked={implCompleted}
                onChange={setImplCompleted}
                required
            />
            <WorkflowCheckbox
                label={d.codeReviewCompleted}
                checked={reviewCompleted}
                onChange={setReviewCompleted}
                required
            />
            <WorkflowField label={d.pullRequestUrl}>
                <TextInput
                    type="url"
                    value={pullRequestUrl}
                    onChange={(e) => setPullRequestUrl(e.target.value)}
                    placeholder="https://github.com/org/repo/pull/123"
                />
            </WorkflowField>
            <WorkflowField label={d.implementationNotes}>
                <textarea
                    rows={3}
                    value={implementationNotes}
                    onChange={(e) => setImplementationNotes(e.target.value)}
                    placeholder={d.implementationNotesPlaceholder}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label={d.codeReviewNotes}>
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
