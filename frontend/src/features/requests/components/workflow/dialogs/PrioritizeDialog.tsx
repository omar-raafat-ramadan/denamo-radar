'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import { useReasons } from '@/features/master-data/hooks/useMasterData';
import { useLocale } from '@/i18n/LocaleProvider';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { PrioritizationDecision, Request, RequestPriority } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';

import {
    NATIVE_SELECT_CLASS,
    NATIVE_TEXTAREA_CLASS,
    PRIORITY_OPTIONS,
    WorkflowField,
    WorkflowFormDialog,
} from './WorkflowDialogPrimitives';

type PrioritizeDialogProps = {
    request: Request | RequestDetails;
    action: ReturnType<typeof useRequestWorkflowActions>['prioritize'];
    onClose: () => void;
};

export default function PrioritizeDialog({ request, action, onClose }: PrioritizeDialogProps): JSX.Element {
    const { t } = useLocale();
    const d = t.dialogs;
    const detail = request as Partial<RequestDetails>;
    const declineReasonType = request.type === 'FEATURE' ? 'FEATURE_DECLINE' : 'DEFECT_DECLINE';
    const { reasons: declineReasons } = useReasons({ type: declineReasonType }, true);

    const [prioritizeDecision, setPrioritizeDecision] = useState<PrioritizationDecision>('APPROVE');
    const [priority, setPriority] = useState<RequestPriority>(request.priority ?? 'HIGH');
    const [deferralReason, setDeferralReason] = useState(detail.deferralReason ?? '');
    const [prioritizeReasonId, setPrioritizeReasonId] = useState('');
    const [prioritizeComment, setPrioritizeComment] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate(
            {
                decision: prioritizeDecision,
                ...(prioritizeDecision === 'APPROVE' ? { priority } : {}),
                ...(prioritizeDecision === 'DEFER' ? { deferralReason: deferralReason.trim(), priority } : {}),
                ...(prioritizeDecision === 'DECLINE' ? { reasonId: prioritizeReasonId } : {}),
                ...(prioritizeComment.trim() ? { comment: prioritizeComment.trim() } : {}),
            },
            { onSuccess: onClose }
        );
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            size="lg"
            title={d.prioritizeTitle}
            description={d.prioritizeDesc}
            onSubmit={handleSubmit}
            submitLabel={d.prioritizeSubmit}
            submitVariant={prioritizeDecision === 'DECLINE' ? 'destructive' : 'default'}
            isPending={action.isPending}
        >
            <WorkflowField label={d.decision}>
                <select
                    value={prioritizeDecision}
                    onChange={(e) => setPrioritizeDecision(e.target.value as PrioritizationDecision)}
                    className={NATIVE_SELECT_CLASS}
                >
                    <option value="APPROVE">{d.approveForPlanning}</option>
                    <option value="DEFER">{d.defer}</option>
                    <option value="DECLINE">{d.declineDecision}</option>
                </select>
            </WorkflowField>
            {prioritizeDecision !== 'DECLINE' && (
                <WorkflowField label={prioritizeDecision === 'APPROVE' ? d.priorityRequired : d.priorityOptional}>
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as RequestPriority)}
                        className={NATIVE_SELECT_CLASS}
                    >
                        {PRIORITY_OPTIONS.map((p) => (
                            <option key={p} value={p}>
                                {t.impactsShort[p]}
                            </option>
                        ))}
                    </select>
                </WorkflowField>
            )}
            {prioritizeDecision === 'DEFER' && (
                <WorkflowField label={d.deferralReason}>
                    <textarea
                        rows={3}
                        value={deferralReason}
                        onChange={(e) => setDeferralReason(e.target.value)}
                        required
                        placeholder={d.deferralPlaceholder}
                        className={NATIVE_TEXTAREA_CLASS}
                    />
                </WorkflowField>
            )}
            {prioritizeDecision === 'DECLINE' && (
                <WorkflowField label={d.declineReason}>
                    <select
                        value={prioritizeReasonId}
                        onChange={(e) => setPrioritizeReasonId(e.target.value)}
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
            )}
            <WorkflowField label={d.commentOptional}>
                <textarea
                    rows={2}
                    value={prioritizeComment}
                    onChange={(e) => setPrioritizeComment(e.target.value)}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
