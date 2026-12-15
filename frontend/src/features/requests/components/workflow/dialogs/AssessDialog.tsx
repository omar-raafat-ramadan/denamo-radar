'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import TextInput from '@/components/ui/TextInput';
import { useLocale } from '@/i18n/LocaleProvider';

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
    const { t } = useLocale();
    const d = t.dialogs;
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
            title={d.assessTitle}
            description={d.assessDesc}
            onSubmit={handleSubmit}
            submitLabel={d.assessSubmit}
            isPending={action.isPending}
        >
            {request.type === 'DEFECT' && (
                <>
                    <WorkflowCheckbox
                        label={d.reproducible}
                        checked={isReproducible}
                        onChange={setIsReproducible}
                    />
                    <WorkflowField label={d.reproducibilityNotes}>
                        <textarea
                            rows={2}
                            value={reproducibilityNotes}
                            onChange={(e) => setReproducibilityNotes(e.target.value)}
                            placeholder={d.reproducibilityPlaceholder}
                            className={NATIVE_TEXTAREA_CLASS}
                        />
                    </WorkflowField>
                </>
            )}
            <WorkflowField label={d.confirmedSeverity}>
                <select
                    value={assessSeverity}
                    onChange={(e) => setAssessSeverity(e.target.value as TechnicalSeverity)}
                    required
                    className={NATIVE_SELECT_CLASS}
                >
                    {SEVERITY_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                            {t.impactsShort[s]}
                        </option>
                    ))}
                </select>
            </WorkflowField>
            <WorkflowField label={d.estimatedEffort}>
                <TextInput
                    value={estimatedEffort}
                    onChange={(e) => setEstimatedEffort(e.target.value)}
                    placeholder={d.estimatedEffortPlaceholder}
                    required
                />
            </WorkflowField>
            <WorkflowField label={d.technicalImpact}>
                <textarea
                    rows={3}
                    value={technicalImpact}
                    onChange={(e) => setTechnicalImpact(e.target.value)}
                    placeholder={d.technicalImpactPlaceholder}
                    required
                    minLength={3}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label={d.technicalRisks}>
                <textarea
                    rows={2}
                    value={technicalRisks}
                    onChange={(e) => setTechnicalRisks(e.target.value)}
                    placeholder={d.technicalRisksPlaceholder}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label={d.technicalDependencies}>
                <textarea
                    rows={2}
                    value={technicalDependencies}
                    onChange={(e) => setTechnicalDependencies(e.target.value)}
                    placeholder={d.technicalDependenciesPlaceholder}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
