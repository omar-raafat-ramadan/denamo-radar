'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import { useLocale } from '@/i18n/LocaleProvider';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';

import { NATIVE_TEXTAREA_CLASS, WorkflowField, WorkflowFormDialog } from './WorkflowDialogPrimitives';

type UatApproveDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['uatApprove'];
    onClose: () => void;
};

export function UatApproveDialog({ action, onClose }: UatApproveDialogProps): JSX.Element {
    const { t } = useLocale();
    const d = t.dialogs;
    const [feedback, setFeedback] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate({ ...(feedback.trim() ? { feedback: feedback.trim() } : {}) }, { onSuccess: onClose });
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title={d.uatApproveTitle}
            description={d.uatApproveDesc}
            onSubmit={handleSubmit}
            submitLabel={d.uatApproveSubmit}
            isPending={action.isPending}
        >
            <WorkflowField label={d.uatFeedback}>
                <textarea rows={3} value={feedback} onChange={(e) => setFeedback(e.target.value)} className={NATIVE_TEXTAREA_CLASS} />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}

type UatRejectDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['uatReject'];
    onClose: () => void;
};

export function UatRejectDialog({ action, onClose }: UatRejectDialogProps): JSX.Element {
    const { t } = useLocale();
    const d = t.dialogs;
    const [feedback, setFeedback] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate({ feedback: feedback.trim() }, { onSuccess: onClose });
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title={d.uatRejectTitle}
            description={d.uatRejectDesc}
            onSubmit={handleSubmit}
            submitLabel={d.uatRejectSubmit}
            submitVariant="destructive"
            isPending={action.isPending}
            submitDisabled={!feedback.trim()}
        >
            <WorkflowField label={d.uatRejectFeedback}>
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
