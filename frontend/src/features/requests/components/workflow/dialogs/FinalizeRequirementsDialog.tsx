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

export default function FinalizeRequirementsDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { finalizeRequirements } = useRequestWorkflowActions(request.id);
    const detail = request as Partial<RequestDetails>;

    const [finalizedSpecification, setFinalizedSpecification] = useState(detail.finalizedSpecification ?? '');
    const [acceptanceCriteria, setAcceptanceCriteria] = useState(detail.acceptanceCriteria ?? '');
    const [readinessDependencies, setReadinessDependencies] = useState(detail.readinessDependencies ?? '');
    const [stakeholdersConsulted, setStakeholdersConsulted] = useState(detail.stakeholdersConsulted ?? '');
    const [dorConfirmed, setDorConfirmed] = useState(detail.definitionOfReadyConfirmed ?? false);

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        finalizeRequirements.mutate(
                            {
                                finalizedSpecification: finalizedSpecification.trim(),
                                acceptanceCriteria: acceptanceCriteria.trim(),
                                ...(readinessDependencies.trim() ? { readinessDependencies: readinessDependencies.trim() } : {}),
                                ...(stakeholdersConsulted.trim() ? { stakeholdersConsulted: stakeholdersConsulted.trim() } : {}),
                                definitionOfReadyConfirmed: dorConfirmed,
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Finalize Requirements &amp; Move to Planned</DialogTitle>
                        <DialogDescription>Provide the finalized specification, acceptance criteria, and confirm Definition of Ready.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex flex-col gap-1 font-medium">
                            Finalized Specification *
                            <textarea
                                rows={3}
                                value={finalizedSpecification}
                                onChange={(e) => setFinalizedSpecification(e.target.value)}
                                required
                                minLength={5}
                                placeholder="Final user story or bug fix specification…"
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Acceptance Criteria *
                            <textarea
                                rows={3}
                                value={acceptanceCriteria}
                                onChange={(e) => setAcceptanceCriteria(e.target.value)}
                                required
                                minLength={5}
                                placeholder="- Given… when… then…"
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Readiness Dependencies
                            <textarea
                                rows={2}
                                value={readinessDependencies}
                                onChange={(e) => setReadinessDependencies(e.target.value)}
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Stakeholders Consulted
                            <TextInput
                                value={stakeholdersConsulted}
                                onChange={(e) => setStakeholdersConsulted(e.target.value)}
                                placeholder="e.g. Finance HOD, Operations Lead"
                            />
                        </label>
                        <label className="flex items-center gap-2 font-medium">
                            <input
                                type="checkbox"
                                checked={dorConfirmed}
                                onChange={(e) => setDorConfirmed(e.target.checked)}
                                required
                                className="size-4 rounded border-input"
                            />
                            Confirm Definition of Ready *
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={finalizeRequirements.isPending || !dorConfirmed}>
                            {finalizeRequirements.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Mark as Planned
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
