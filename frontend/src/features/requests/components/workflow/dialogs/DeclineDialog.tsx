'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import { useReasons } from '@/features/master-data/hooks/useMasterData';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { Request } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';

import {
    NATIVE_SELECT_CLASS,
    NATIVE_TEXTAREA_CLASS,
    WorkflowField,
    WorkflowFormDialog,
} from './WorkflowDialogPrimitives';

type DeclineDialogProps = {
    request: Request | RequestDetails;
    action: ReturnType<typeof useRequestWorkflowActions>['decline'];
    onClose: () => void;
};

export default function DeclineDialog({ request, action, onClose }: DeclineDialogProps): JSX.Element {
    const declineReasonType = request.type === 'FEATURE' ? 'FEATURE_DECLINE' : 'DEFECT_DECLINE';
    const { reasons: declineReasons } = useReasons({ type: declineReasonType }, true);

    const [declineReasonId, setDeclineReasonId] = useState('');
    const [declineComment, setDeclineComment] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        if (!declineReasonId) return;
        action.mutate(
            {
                reasonId: declineReasonId,
                ...(declineComment.trim() ? { comment: declineComment.trim() } : {}),
            },
            { onSuccess: onClose }
        );
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title="Decline Request"
            description="Select a standardized decline reason to return this request to the requester."
            onSubmit={handleSubmit}
            submitLabel="Decline Request"
            submitVariant="destructive"
            isPending={action.isPending}
            submitDisabled={!declineReasonId}
        >
            <WorkflowField label="Decline Reason *">
                <select
                    value={declineReasonId}
                    onChange={(e) => setDeclineReasonId(e.target.value)}
                    required
                    className={NATIVE_SELECT_CLASS}
                >
                    <option value="">Select reason…</option>
                    {declineReasons.map((r) => (
                        <option key={r.id} value={r.id}>
                            {r.label}
                        </option>
                    ))}
                </select>
            </WorkflowField>
            <WorkflowField label="Comment (optional)">
                <textarea
                    rows={3}
                    value={declineComment}
                    onChange={(e) => setDeclineComment(e.target.value)}
                    placeholder="Additional context for the requester…"
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
