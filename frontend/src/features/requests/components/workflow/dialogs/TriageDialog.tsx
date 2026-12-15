'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import TextInput from '@/components/ui/TextInput';
import { useGearModules } from '@/features/master-data/hooks/useMasterData';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { Request, TechnicalSeverity } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';

import {
    NATIVE_SELECT_CLASS,
    NATIVE_TEXTAREA_CLASS,
    SEVERITY_OPTIONS,
    WorkflowField,
    WorkflowFormDialog,
} from './WorkflowDialogPrimitives';

type TriageDialogProps = {
    request: Request | RequestDetails;
    action: ReturnType<typeof useRequestWorkflowActions>['triage'];
    onClose: () => void;
};

export default function TriageDialog({ request, action, onClose }: TriageDialogProps): JSX.Element {
    const detail = request as Partial<RequestDetails>;
    const { gearModules } = useGearModules(false, true);

    const [triageModuleId, setTriageModuleId] = useState(detail.gearModuleId ?? request.gearModule?.id ?? '');
    const [triageModuleOther, setTriageModuleOther] = useState(request.gearModuleOther ?? '');
    const [triageSeverity, setTriageSeverity] = useState<TechnicalSeverity | ''>(request.technicalSeverity ?? '');
    const [assignedTeam, setAssignedTeam] = useState(detail.assignedTeam ?? '');
    const [triageNotes, setTriageNotes] = useState(detail.triageNotes ?? '');

    const selectedTriageModule = gearModules.find((m) => m.id === triageModuleId);

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate(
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
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            size="lg"
            title="Review & Triage Request"
            description="Confirm module, technical severity, and assign a team to move to Under Assessment."
            onSubmit={handleSubmit}
            submitLabel="Move to Assessment"
            isPending={action.isPending}
        >
            <WorkflowField label="Gear Module">
                <select
                    value={triageModuleId}
                    onChange={(e) => setTriageModuleId(e.target.value)}
                    className={NATIVE_SELECT_CLASS}
                >
                    <option value="">Keep current</option>
                    {gearModules.map((m) => (
                        <option key={m.id} value={m.id}>
                            {m.name}
                        </option>
                    ))}
                </select>
            </WorkflowField>
            {selectedTriageModule?.isOther && (
                <WorkflowField label="Other Module Name">
                    <TextInput value={triageModuleOther} onChange={(e) => setTriageModuleOther(e.target.value)} required />
                </WorkflowField>
            )}
            <WorkflowField label="Technical Severity">
                <select
                    value={triageSeverity}
                    onChange={(e) => setTriageSeverity(e.target.value as TechnicalSeverity | '')}
                    className={NATIVE_SELECT_CLASS}
                >
                    <option value="">Select severity (optional)</option>
                    {SEVERITY_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}
                </select>
            </WorkflowField>
            <WorkflowField label="Assigned Team">
                <TextInput
                    value={assignedTeam}
                    onChange={(e) => setAssignedTeam(e.target.value)}
                    placeholder="e.g. Backend Engineering"
                />
            </WorkflowField>
            <WorkflowField label="Triage Notes">
                <textarea
                    rows={3}
                    value={triageNotes}
                    onChange={(e) => setTriageNotes(e.target.value)}
                    placeholder="Completeness check, duplicate check, routing notes…"
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
