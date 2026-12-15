'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function UatApproveDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { uatApprove } = useRequestWorkflowActions(request.id);
    const [uatFeedback, setUatFeedback] = useState('');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="sm:max-w-md">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        uatApprove.mutate(
                            { ...(uatFeedback.trim() ? { feedback: uatFeedback.trim() } : {}) },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Approve Business UAT</DialogTitle>
                        <DialogDescription>Sign off on UAT to move this request to Ready for Release.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex flex-col gap-1 font-medium">
                            UAT Feedback (optional)
                            <textarea rows={3} value={uatFeedback} onChange={(e) => setUatFeedback(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                        <Button type="submit" disabled={uatApprove.isPending}>
                            {uatApprove.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Approve UAT
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
