'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import TextInput from '@/components/ui/TextInput';
import { useGearModules } from '@/features/master-data/hooks/useMasterData';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { TechnicalSeverity } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';
import { SEVERITY_OPTIONS } from './constants';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function TriageDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { triage } = useRequestWorkflowActions(request.id);
    const { gearModules } = useGearModules(false);
    const detail = request as Partial<RequestDetails>;

    const [triageModuleId, setTriageModuleId] = useState(detail.gearModuleId ?? request.gearModule?.id ?? '');
    const [triageModuleOther, setTriageModuleOther] = useState(request.gearModuleOther ?? '');
    const [triageSeverity, setTriageSeverity] = useState<TechnicalSeverity | ''>(request.technicalSeverity ?? '');
    const [assignedTeam, setAssignedTeam] = useState(detail.assignedTeam ?? '');
    const [triageNotes, setTriageNotes] = useState(detail.triageNotes ?? '');

    const selectedTriageModule = gearModules.find((m) => m.id === triageModuleId);

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        triage.mutate(
                            {
                                ...(triageModuleId ? { gearModuleId: triageModuleId } : {}),
                                ...(selectedTriageModule?.isOther && triageModuleOther.trim()
                                    ? { gearModuleOther: triageModuleOther.trim() }
                                    : {}),
                                ...(triageSeverity ? { technicalSeverity: triageSeverity } : {}),
                                ...(assignedTeam.trim() ? { assignedTeam: assignedTeam.trim() } : {}),
                                ...(triageNotes.trim() ? { triageNotes: triageNotes.trim() } : {}),
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Review &amp; Triage Request</DialogTitle>
                        <DialogDescription>Confirm module, technical severity, and assign a team to move to Under Assessment.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex flex-col gap-1 font-medium">
                            Gear Module
                            <select
                                value={triageModuleId}
                                onChange={(e) => setTriageModuleId(e.target.value)}
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                            >
                                <option value="">Keep current</option>
                                {gearModules.map((m) => (
                                    <option key={m.id} value={m.id}>
                                        {m.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                        {selectedTriageModule?.isOther && (
                            <label className="flex flex-col gap-1 font-medium">
                                Other Module Name
                                <TextInput value={triageModuleOther} onChange={(e) => setTriageModuleOther(e.target.value)} required />
                            </label>
                        )}
                        <label className="flex flex-col gap-1 font-medium">
                            Technical Severity
                            <select
                                value={triageSeverity}
                                onChange={(e) => setTriageSeverity(e.target.value as TechnicalSeverity | '')}
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                            >
                                <option value="">Select severity (optional)</option>
                                {SEVERITY_OPTIONS.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Assigned Team
                            <TextInput
                                value={assignedTeam}
                                onChange={(e) => setAssignedTeam(e.target.value)}
                                placeholder="e.g. Backend Engineering"
                            />
                        </label>
                        <label className="flex flex-col gap-1 font-medium">
                            Triage Notes
                            <textarea
                                rows={3}
                                value={triageNotes}
                                onChange={(e) => setTriageNotes(e.target.value)}
                                placeholder="Completeness check, duplicate check, routing notes…"
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={triage.isPending}>
                            {triage.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Move to Assessment
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
