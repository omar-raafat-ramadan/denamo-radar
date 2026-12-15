'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import { useReasons } from '@/features/master-data/hooks/useMasterData';
import { useLocale } from '@/i18n/LocaleProvider';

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
    const { t } = useLocale();
    const d = t.dialogs;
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
            title={d.declineTitle}
            description={d.declineDesc}
            onSubmit={handleSubmit}
            submitLabel={d.declineSubmit}
            submitVariant="destructive"
            isPending={action.isPending}
            submitDisabled={!declineReasonId}
        >
            <WorkflowField label={d.declineReason}>
                <select
                    value={declineReasonId}
                    onChange={(e) => setDeclineReasonId(e.target.value)}
                    required
                    className={NATIVE_SELECT_CLASS}
                >
                    <option value="">{d.selectReason}</option>
                    {declineReasons.map((r) => (
                        <option key={r.id} value={r.id}>
                            {r.label}
                        </option>
                    ))}
                </select>
            </WorkflowField>
            <WorkflowField label={d.commentOptional}>
                <textarea
                    rows={3}
                    value={declineComment}
                    onChange={(e) => setDeclineComment(e.target.value)}
                    placeholder={d.declineCommentPlaceholder}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
