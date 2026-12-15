'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function CloseRequestDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { closeRequest } = useRequestWorkflowActions(request.id);

    const [prodVerified, setProdVerified] = useState(true);
    const [prodNotes, setProdNotes] = useState('');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="sm:max-w-md">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        closeRequest.mutate(
                            {
                                productionVerified: prodVerified,
                                ...(prodNotes.trim() ? { productionVerificationNotes: prodNotes.trim() } : {}),
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Verify in Production &amp; Close</DialogTitle>
                        <DialogDescription>Confirm production verification to close this request.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex items-center gap-2 font-medium">
                            <input type="checkbox" checked={prodVerified} onChange={(e) => setProdVerified(e.target.checked)} required className="size-4 rounded border-input" />
                            Production verification completed *
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Verification Notes (optional)
                            <textarea rows={3} value={prodNotes} onChange={(e) => setProdNotes(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                        <Button type="submit" disabled={closeRequest.isPending || !prodVerified}>
                            {closeRequest.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Close Request
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
