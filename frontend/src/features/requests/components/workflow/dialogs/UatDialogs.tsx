'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';

import { NATIVE_TEXTAREA_CLASS, WorkflowField, WorkflowFormDialog } from './WorkflowDialogPrimitives';

type UatApproveDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['uatApprove'];
    onClose: () => void;
};

export function UatApproveDialog({ action, onClose }: UatApproveDialogProps): JSX.Element {
    const [feedback, setFeedback] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate({ ...(feedback.trim() ? { feedback: feedback.trim() } : {}) }, { onSuccess: onClose });
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title="Approve Business UAT"
            description="Sign off on UAT to move this request to Ready for Release."
            onSubmit={handleSubmit}
            submitLabel="Approve UAT"
            isPending={action.isPending}
        >
            <WorkflowField label="UAT Feedback (optional)">
                <textarea
                    rows={3}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}

type UatRejectDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['uatReject'];
    onClose: () => void;
};

export function UatRejectDialog({ action, onClose }: UatRejectDialogProps): JSX.Element {
    const [feedback, setFeedback] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate({ feedback: feedback.trim() }, { onSuccess: onClose });
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title="Reject Business UAT"
            description="Provide required feedback to return this request to In Progress."
            onSubmit={handleSubmit}
            submitLabel="Reject UAT"
            submitVariant="destructive"
            isPending={action.isPending}
            submitDisabled={!feedback.trim()}
        >
            <WorkflowField label="Rejection Feedback *">
                <textarea
                    rows={3}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    required
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
