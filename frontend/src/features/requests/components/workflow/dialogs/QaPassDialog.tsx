'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function QaPassDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { qaPass } = useRequestWorkflowActions(request.id);

    const [qaAcceptanceVerified, setQaAcceptanceVerified] = useState(true);
    const [qaRegressionDone, setQaRegressionDone] = useState(true);
    const [qaNotes, setQaNotes] = useState('');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="sm:max-w-md">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        qaPass.mutate(
                            {
                                acceptanceCriteriaVerified: qaAcceptanceVerified,
                                regressionTestingCompleted: qaRegressionDone,
                                ...(qaNotes.trim() ? { notes: qaNotes.trim() } : {}),
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Pass QA Verification</DialogTitle>
                        <DialogDescription>Confirm acceptance criteria and regression testing to move this request to Pending UAT.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex items-center gap-2 font-medium">
                            <input type="checkbox" checked={qaAcceptanceVerified} onChange={(e) => setQaAcceptanceVerified(e.target.checked)} required className="size-4 rounded border-input" />
                            Acceptance criteria verified *
                        </label>
                        <label className="flex items-center gap-2 font-medium">
                            <input type="checkbox" checked={qaRegressionDone} onChange={(e) => setQaRegressionDone(e.target.checked)} required className="size-4 rounded border-input" />
                            Regression testing completed *
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            QA Notes (optional)
                            <textarea rows={3} value={qaNotes} onChange={(e) => setQaNotes(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                        <Button type="submit" disabled={qaPass.isPending || !qaAcceptanceVerified || !qaRegressionDone}>
                            {qaPass.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Pass QA
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
