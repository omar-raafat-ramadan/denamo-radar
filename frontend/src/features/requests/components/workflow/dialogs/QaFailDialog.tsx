'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function QaFailDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { qaFail } = useRequestWorkflowActions(request.id);

    const [qaFailureDetails, setQaFailureDetails] = useState('');
    const [qaNotes, setQaNotes] = useState('');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="sm:max-w-md">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        qaFail.mutate(
                            {
                                failureDetails: qaFailureDetails.trim(),
                                ...(qaNotes.trim() ? { notes: qaNotes.trim() } : {}),
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Fail QA Verification</DialogTitle>
                        <DialogDescription>Describe the failure details to return this request to In Progress for engineering rework.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex flex-col gap-1 font-medium">
                            Failure Details *
                            <textarea rows={3} value={qaFailureDetails} onChange={(e) => setQaFailureDetails(e.target.value)} required className="rounded-md border border-input bg-background p-2.5 text-sm" />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Environment / Additional Notes (optional)
                            <textarea rows={2} value={qaNotes} onChange={(e) => setQaNotes(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                        <Button type="submit" variant="destructive" disabled={qaFail.isPending || !qaFailureDetails.trim()}>
                            {qaFail.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Fail QA &amp; Return
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
