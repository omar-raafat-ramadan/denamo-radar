'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import TextInput from '@/components/ui/TextInput';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function RecordReleaseDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { recordRelease } = useRequestWorkflowActions(request.id);

    const [releaseVersion, setReleaseVersion] = useState('');
    const [deploymentDate, setDeploymentDate] = useState('');
    const [releaseNotes, setReleaseNotes] = useState('');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="sm:max-w-md">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        recordRelease.mutate(
                            {
                                releaseVersion: releaseVersion.trim(),
                                ...(deploymentDate ? { deploymentDate: new Date(deploymentDate).toISOString() } : {}),
                                ...(releaseNotes.trim() ? { releaseNotes: releaseNotes.trim() } : {}),
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Record Production Release</DialogTitle>
                        <DialogDescription>Record the deployed release version and notify stakeholders.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex flex-col gap-1 font-medium">
                            Release Version *
                            <TextInput value={releaseVersion} onChange={(e) => setReleaseVersion(e.target.value)} placeholder="e.g. v2.14.0" required />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Deployment Date (optional)
                            <TextInput type="datetime-local" value={deploymentDate} onChange={(e) => setDeploymentDate(e.target.value)} />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Release Notes (optional)
                            <textarea rows={3} value={releaseNotes} onChange={(e) => setReleaseNotes(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                        <Button type="submit" disabled={recordRelease.isPending || !releaseVersion.trim()}>
                            {recordRelease.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Record Release
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
