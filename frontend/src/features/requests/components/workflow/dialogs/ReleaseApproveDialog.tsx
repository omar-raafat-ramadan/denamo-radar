'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function ReleaseApproveDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { releaseApprove } = useRequestWorkflowActions(request.id);
    const [releaseApproveNotes, setReleaseApproveNotes] = useState('');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="sm:max-w-md">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        releaseApprove.mutate(
                            { ...(releaseApproveNotes.trim() ? { notes: releaseApproveNotes.trim() } : {}) },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Authorize Production Release</DialogTitle>
                        <DialogDescription>Approve this request for production deployment.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex flex-col gap-1 font-medium">
                            Authorization Notes (optional)
                            <textarea rows={3} value={releaseApproveNotes} onChange={(e) => setReleaseApproveNotes(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                        <Button type="submit" disabled={releaseApprove.isPending}>
                            {releaseApprove.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Authorize Release
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
