'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import TextInput from '@/components/ui/TextInput';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { Request, TechnicalSeverity } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';

import {
    NATIVE_SELECT_CLASS,
    NATIVE_TEXTAREA_CLASS,
    SEVERITY_OPTIONS,
    WorkflowCheckbox,
    WorkflowField,
    WorkflowFormDialog,
} from './WorkflowDialogPrimitives';

type AssessDialogProps = {
    request: Request | RequestDetails;
    action: ReturnType<typeof useRequestWorkflowActions>['assess'];
    onClose: () => void;
};

export default function AssessDialog({ request, action, onClose }: AssessDialogProps): JSX.Element {
    const detail = request as Partial<RequestDetails>;

    const [isReproducible, setIsReproducible] = useState<boolean>(detail.isReproducible ?? true);
    const [reproducibilityNotes, setReproducibilityNotes] = useState(detail.reproducibilityNotes ?? '');
    const [technicalImpact, setTechnicalImpact] = useState(detail.technicalImpact ?? '');
    const [technicalRisks, setTechnicalRisks] = useState(detail.technicalRisks ?? '');
    const [technicalDependencies, setTechnicalDependencies] = useState(detail.technicalDependencies ?? '');
    const [estimatedEffort, setEstimatedEffort] = useState(detail.estimatedEffort ?? '');
    const [assessSeverity, setAssessSeverity] = useState<TechnicalSeverity>(request.technicalSeverity ?? 'MEDIUM');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate(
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
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            size="lg"
            title="Technical Assessment"
            description="Record technical impact, risks, dependencies, effort estimate, and confirmed severity."
            onSubmit={handleSubmit}
            submitLabel="Save Assessment"
            isPending={action.isPending}
        >
            {request.type === 'DEFECT' && (
                <>
                    <WorkflowCheckbox
                        label="Defect is reproducible"
                        checked={isReproducible}
                        onChange={setIsReproducible}
                    />
                    <WorkflowField label="Reproducibility Notes">
                        <textarea
                            rows={2}
                            value={reproducibilityNotes}
                            onChange={(e) => setReproducibilityNotes(e.target.value)}
                            placeholder="Environment, data conditions, reproduction details…"
                            className={NATIVE_TEXTAREA_CLASS}
                        />
                    </WorkflowField>
                </>
            )}
            <WorkflowField label="Confirmed Technical Severity *">
                <select
                    value={assessSeverity}
                    onChange={(e) => setAssessSeverity(e.target.value as TechnicalSeverity)}
                    required
                    className={NATIVE_SELECT_CLASS}
                >
                    {SEVERITY_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}
                </select>
            </WorkflowField>
            <WorkflowField label="Estimated Effort *">
                <TextInput
                    value={estimatedEffort}
                    onChange={(e) => setEstimatedEffort(e.target.value)}
                    placeholder="e.g. 3 days / 5 story points"
                    required
                />
            </WorkflowField>
            <WorkflowField label="Technical Impact *">
                <textarea
                    rows={3}
                    value={technicalImpact}
                    onChange={(e) => setTechnicalImpact(e.target.value)}
                    placeholder="Modules, APIs, schemas, or services affected…"
                    required
                    minLength={3}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label="Technical Risks">
                <textarea
                    rows={2}
                    value={technicalRisks}
                    onChange={(e) => setTechnicalRisks(e.target.value)}
                    placeholder="Regression risks, data migration concerns…"
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label="Technical Dependencies">
                <textarea
                    rows={2}
                    value={technicalDependencies}
                    onChange={(e) => setTechnicalDependencies(e.target.value)}
                    placeholder="External APIs, other services, or prerequisite work…"
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
