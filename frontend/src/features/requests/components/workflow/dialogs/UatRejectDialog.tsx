'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function UatRejectDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { uatReject } = useRequestWorkflowActions(request.id);
    const [uatFeedback, setUatFeedback] = useState('');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="sm:max-w-md">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        uatReject.mutate({ feedback: uatFeedback.trim() }, { onSuccess: onClose });
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Reject Business UAT</DialogTitle>
                        <DialogDescription>Provide required feedback to return this request to In Progress.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex flex-col gap-1 font-medium">
                            Rejection Feedback *
                            <textarea rows={3} value={uatFeedback} onChange={(e) => setUatFeedback(e.target.value)} required className="rounded-md border border-input bg-background p-2.5 text-sm" />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                        <Button type="submit" variant="destructive" disabled={uatReject.isPending || !uatFeedback.trim()}>
                            {uatReject.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Reject UAT
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
