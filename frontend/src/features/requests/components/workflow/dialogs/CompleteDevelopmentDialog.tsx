'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import TextInput from '@/components/ui/TextInput';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { RequestDetails } from '../../../types/RequestDetails';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function CompleteDevelopmentDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { completeDevelopment } = useRequestWorkflowActions(request.id);
    const detail = request as Partial<RequestDetails>;

    const [implCompleted, setImplCompleted] = useState(true);
    const [reviewCompleted, setReviewCompleted] = useState(true);
    const [pullRequestUrl, setPullRequestUrl] = useState(detail.pullRequestUrl ?? '');
    const [implementationNotes, setImplementationNotes] = useState(detail.implementationNotes ?? '');
    const [codeReviewNotes, setCodeReviewNotes] = useState(detail.codeReviewNotes ?? '');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        completeDevelopment.mutate(
                            {
                                implementationCompleted: implCompleted,
                                codeReviewCompleted: reviewCompleted,
                                ...(pullRequestUrl.trim() ? { pullRequestUrl: pullRequestUrl.trim() } : {}),
                                ...(implementationNotes.trim() ? { implementationNotes: implementationNotes.trim() } : {}),
                                ...(codeReviewNotes.trim() ? { codeReviewNotes: codeReviewNotes.trim() } : {}),
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Complete Development &amp; Handover to QA</DialogTitle>
                        <DialogDescription>Confirm implementation and code review are complete to move this request to In QA.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex items-center gap-2 font-medium">
                            <input
                                type="checkbox"
                                checked={implCompleted}
                                onChange={(e) => setImplCompleted(e.target.checked)}
                                required
                                className="size-4 rounded border-input"
                            />
                            Implementation completed *
                        </label>
                        <label className="flex items-center gap-2 font-medium">
                            <input
                                type="checkbox"
                                checked={reviewCompleted}
                                onChange={(e) => setReviewCompleted(e.target.checked)}
                                required
                                className="size-4 rounded border-input"
                            />
                            Code review completed *
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Pull Request URL
                            <TextInput
                                type="url"
                                value={pullRequestUrl}
                                onChange={(e) => setPullRequestUrl(e.target.value)}
                                placeholder="https://github.com/org/repo/pull/123"
                            />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Implementation Notes for QA
                            <textarea
                                rows={3}
                                value={implementationNotes}
                                onChange={(e) => setImplementationNotes(e.target.value)}
                                placeholder="Summary of changes and how QA should verify…"
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Code Review Notes
                            <textarea
                                rows={2}
                                value={codeReviewNotes}
                                onChange={(e) => setCodeReviewNotes(e.target.value)}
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
                            disabled={completeDevelopment.isPending || !implCompleted || !reviewCompleted}
                        >
                            {completeDevelopment.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Handover to QA
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
