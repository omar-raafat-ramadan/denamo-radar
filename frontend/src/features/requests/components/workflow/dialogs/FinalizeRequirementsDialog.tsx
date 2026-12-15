'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import { useLocale } from '@/i18n/LocaleProvider';

import TextInput from '@/components/ui/TextInput';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { Request } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';

import {
    NATIVE_TEXTAREA_CLASS,
    WorkflowCheckbox,
    WorkflowField,
    WorkflowFormDialog,
} from './WorkflowDialogPrimitives';

type FinalizeRequirementsDialogProps = {
    request: Request | RequestDetails;
    action: ReturnType<typeof useRequestWorkflowActions>['finalizeRequirements'];
    onClose: () => void;
};

export default function FinalizeRequirementsDialog({
    request,
    action,
    onClose,
}: FinalizeRequirementsDialogProps): JSX.Element {
    const { t } = useLocale();
    const d = t.dialogs;
    const detail = request as Partial<RequestDetails>;

    const [finalizedSpecification, setFinalizedSpecification] = useState(detail.finalizedSpecification ?? '');
    const [acceptanceCriteria, setAcceptanceCriteria] = useState(detail.acceptanceCriteria ?? '');
    const [readinessDependencies, setReadinessDependencies] = useState(detail.readinessDependencies ?? '');
    const [stakeholdersConsulted, setStakeholdersConsulted] = useState(detail.stakeholdersConsulted ?? '');
    const [dorConfirmed, setDorConfirmed] = useState(detail.definitionOfReadyConfirmed ?? false);

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate(
            {
                finalizedSpecification: finalizedSpecification.trim(),
                acceptanceCriteria: acceptanceCriteria.trim(),
                ...(readinessDependencies.trim() ? { readinessDependencies: readinessDependencies.trim() } : {}),
                ...(stakeholdersConsulted.trim() ? { stakeholdersConsulted: stakeholdersConsulted.trim() } : {}),
                definitionOfReadyConfirmed: dorConfirmed,
            },
            { onSuccess: onClose }
        );
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            size="lg"
            title={d.finalizeTitle}
            description={d.finalizeDesc}
            onSubmit={handleSubmit}
            submitLabel={d.finalizeSubmit}
            isPending={action.isPending}
            submitDisabled={!dorConfirmed}
        >
            <WorkflowField label={d.finalizedSpec}>
                <textarea
                    rows={3}
                    value={finalizedSpecification}
                    onChange={(e) => setFinalizedSpecification(e.target.value)}
                    required
                    minLength={5}
                    placeholder={d.finalizedSpecPlaceholder}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label={d.acceptanceCriteria}>
                <textarea
                    rows={3}
                    value={acceptanceCriteria}
                    onChange={(e) => setAcceptanceCriteria(e.target.value)}
                    required
                    minLength={5}
                    placeholder={d.acceptancePlaceholder}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label={d.readinessDependencies}>
                <textarea
                    rows={2}
                    value={readinessDependencies}
                    onChange={(e) => setReadinessDependencies(e.target.value)}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label={d.stakeholders}>
                <TextInput
                    value={stakeholdersConsulted}
                    onChange={(e) => setStakeholdersConsulted(e.target.value)}
                    placeholder={d.stakeholdersPlaceholder}
                />
            </WorkflowField>
            <WorkflowCheckbox
                label={d.confirmReady}
                checked={dorConfirmed}
                onChange={setDorConfirmed}
                required
            />
        </WorkflowFormDialog>
    );
}
