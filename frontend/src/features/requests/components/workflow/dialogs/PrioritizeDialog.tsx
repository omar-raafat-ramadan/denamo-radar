'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { useReasons } from '@/features/master-data/hooks/useMasterData';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { PrioritizationDecision, RequestPriority } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';
import { PRIORITY_OPTIONS } from './constants';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function PrioritizeDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { prioritize } = useRequestWorkflowActions(request.id);
    const declineReasonType = request.type === 'FEATURE' ? 'FEATURE_DECLINE' : 'DEFECT_DECLINE';
    const { reasons: declineReasons } = useReasons({ type: declineReasonType });
    const detail = request as Partial<RequestDetails>;

    const [prioritizeDecision, setPrioritizeDecision] = useState<PrioritizationDecision>('APPROVE');
    const [priority, setPriority] = useState<RequestPriority>(request.priority ?? 'HIGH');
    const [deferralReason, setDeferralReason] = useState(detail.deferralReason ?? '');
    const [prioritizeReasonId, setPrioritizeReasonId] = useState('');
    const [prioritizeComment, setPrioritizeComment] = useState('');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        prioritize.mutate(
                            {
                                decision: prioritizeDecision,
                                ...(prioritizeDecision === 'APPROVE' ? { priority } : {}),
                                ...(prioritizeDecision === 'DEFER' ? { deferralReason: deferralReason.trim(), priority } : {}),
                                ...(prioritizeDecision === 'DECLINE' ? { reasonId: prioritizeReasonId } : {}),
                                ...(prioritizeComment.trim() ? { comment: prioritizeComment.trim() } : {}),
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Prioritize Request</DialogTitle>
                        <DialogDescription>Approve for planning, defer to a later cycle, or decline with a reason.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex flex-col gap-1 font-medium">
                            Decision *
                            <select
                                value={prioritizeDecision}
                                onChange={(e) => setPrioritizeDecision(e.target.value as PrioritizationDecision)}
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                            >
                                <option value="APPROVE">Approve for Planning</option>
                                <option value="DEFER">Defer</option>
                                <option value="DECLINE">Decline</option>
                            </select>
                        </label>
                        {prioritizeDecision !== 'DECLINE' && (
                            <label className="flex flex-col gap-1 font-medium">
                                Priority {prioritizeDecision === 'APPROVE' ? '*' : '(optional)'}
                                <select
                                    value={priority}
                                    onChange={(e) => setPriority(e.target.value as RequestPriority)}
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                >
                                    {PRIORITY_OPTIONS.map((p) => (
                                        <option key={p} value={p}>
                                            {p}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        )}
                        {prioritizeDecision === 'DEFER' && (
                            <label className="flex flex-col gap-1 font-medium">
                                Deferral Reason *
                                <textarea
                                    rows={3}
                                    value={deferralReason}
                                    onChange={(e) => setDeferralReason(e.target.value)}
                                    required
                                    placeholder="Explain why this request is deferred…"
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                        )}
                        {prioritizeDecision === 'DECLINE' && (
                            <label className="flex flex-col gap-1 font-medium">
                                Decline Reason *
                                <select
                                    value={prioritizeReasonId}
                                    onChange={(e) => setPrioritizeReasonId(e.target.value)}
                                    required
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                >
                                    <option value="">Select reason…</option>
                                    {declineReasons.map((r) => (
                                        <option key={r.id} value={r.id}>
                                            {r.label}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        )}
                        <label className="flex flex-col gap-1 font-medium">
                            Comments (optional)
                            <textarea
                                rows={2}
                                value={prioritizeComment}
                                onChange={(e) => setPrioritizeComment(e.target.value)}
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant={prioritizeDecision === 'DECLINE' ? 'destructive' : 'default'}
                            disabled={prioritize.isPending}
                        >
                            {prioritize.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Save Decision
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
