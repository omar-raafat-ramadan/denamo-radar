'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import TextInput from '@/components/ui/TextInput';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { TechnicalSeverity } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';
import { SEVERITY_OPTIONS } from './constants';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function AssessDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { assess } = useRequestWorkflowActions(request.id);
    const detail = request as Partial<RequestDetails>;

    const [isReproducible, setIsReproducible] = useState<boolean>(detail.isReproducible ?? true);
    const [reproducibilityNotes, setReproducibilityNotes] = useState(detail.reproducibilityNotes ?? '');
    const [technicalImpact, setTechnicalImpact] = useState(detail.technicalImpact ?? '');
    const [technicalRisks, setTechnicalRisks] = useState(detail.technicalRisks ?? '');
    const [technicalDependencies, setTechnicalDependencies] = useState(detail.technicalDependencies ?? '');
    const [estimatedEffort, setEstimatedEffort] = useState(detail.estimatedEffort ?? '');
    const [assessSeverity, setAssessSeverity] = useState<TechnicalSeverity>(request.technicalSeverity ?? 'MEDIUM');

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        assess.mutate(
                            {
                                ...(request.type === 'DEFECT' ? { isReproducible } : {}),
                                ...(reproducibilityNotes.trim() ? { reproducibilityNotes: reproducibilityNotes.trim() } : {}),
                                technicalImpact: technicalImpact.trim(),
                                ...(technicalRisks.trim() ? { technicalRisks: technicalRisks.trim() } : {}),
                                ...(technicalDependencies.trim() ? { technicalDependencies: technicalDependencies.trim() } : {}),
                                estimatedEffort: estimatedEffort.trim(),
                                technicalSeverity: assessSeverity,
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Technical Assessment</DialogTitle>
                        <DialogDescription>Record technical impact, risks, dependencies, effort estimate, and confirmed severity.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        {request.type === 'DEFECT' && (
                            <>
                                <label className="flex items-center gap-2 font-medium">
                                    <input
                                        type="checkbox"
                                        checked={isReproducible}
                                        onChange={(e) => setIsReproducible(e.target.checked)}
                                        className="size-4 rounded border-input"
                                    />
                                    Defect is reproducible
                                </label>
                                <label className="flex flex-col gap-1 font-medium">
                                    Reproducibility Notes
                                    <textarea
                                        rows={2}
                                        value={reproducibilityNotes}
                                        onChange={(e) => setReproducibilityNotes(e.target.value)}
                                        placeholder="Environment, data conditions, reproduction details…"
                                        className="rounded-md border border-input bg-background p-2.5 text-sm"
                                    />
                                </label>
                            </>
                        )}
                        <label className="flex flex-col gap-1 font-medium">
                            Confirmed Technical Severity *
                            <select
                                value={assessSeverity}
                                onChange={(e) => setAssessSeverity(e.target.value as TechnicalSeverity)}
                                required
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                            >
                                {SEVERITY_OPTIONS.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Estimated Effort *
                            <TextInput
                                value={estimatedEffort}
                                onChange={(e) => setEstimatedEffort(e.target.value)}
                                placeholder="e.g. 3 days / 5 story points"
                                required
                            />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Technical Impact *
                            <textarea
                                rows={3}
                                value={technicalImpact}
                                onChange={(e) => setTechnicalImpact(e.target.value)}
                                placeholder="Modules, APIs, schemas, or services affected…"
                                required
                                minLength={3}
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Technical Risks
                            <textarea
                                rows={2}
                                value={technicalRisks}
                                onChange={(e) => setTechnicalRisks(e.target.value)}
                                placeholder="Regression risks, data migration concerns…"
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Technical Dependencies
                            <textarea
                                rows={2}
                                value={technicalDependencies}
                                onChange={(e) => setTechnicalDependencies(e.target.value)}
                                placeholder="External APIs, other services, or prerequisite work…"
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={assess.isPending}>
                            {assess.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Save Assessment
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
