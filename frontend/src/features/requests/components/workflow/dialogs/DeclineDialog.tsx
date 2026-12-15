'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { useReasons } from '@/features/master-data/hooks/useMasterData';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function DeclineDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { decline } = useRequestWorkflowActions(request.id);
    const declineReasonType = request.type === 'FEATURE' ? 'FEATURE_DECLINE' : 'DEFECT_DECLINE';
    const { reasons: declineReasons } = useReasons({ type: declineReasonType });

    const [declineReasonId, setDeclineReasonId] = useState('');
    const [declineComment, setDeclineComment] = useState('');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="sm:max-w-md">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        if (!declineReasonId) return;
                        decline.mutate(
                            {
                                reasonId: declineReasonId,
                                ...(declineComment.trim() ? { comment: declineComment.trim() } : {}),
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Decline Request</DialogTitle>
                        <DialogDescription>Select a standardized decline reason to return this request to the requester.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex flex-col gap-1 font-medium">
                            Decline Reason *
                            <select
                                value={declineReasonId}
                                onChange={(e) => setDeclineReasonId(e.target.value)}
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
                        <label className="flex flex-col gap-1 font-medium">
                            Comment (optional)
                            <textarea
                                rows={3}
                                value={declineComment}
                                onChange={(e) => setDeclineComment(e.target.value)}
                                placeholder="Additional context for the requester…"
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="destructive" disabled={decline.isPending || !declineReasonId}>
                            {decline.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Decline Request
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
