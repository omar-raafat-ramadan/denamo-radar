'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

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
            title="Finalize Requirements & Move to Planned"
            description="Provide the finalized specification, acceptance criteria, and confirm Definition of Ready."
            onSubmit={handleSubmit}
            submitLabel="Mark as Planned"
            isPending={action.isPending}
            submitDisabled={!dorConfirmed}
        >
            <WorkflowField label="Finalized Specification *">
                <textarea
                    rows={3}
                    value={finalizedSpecification}
                    onChange={(e) => setFinalizedSpecification(e.target.value)}
                    required
                    minLength={5}
                    placeholder="Final user story or bug fix specification…"
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label="Acceptance Criteria *">
                <textarea
                    rows={3}
                    value={acceptanceCriteria}
                    onChange={(e) => setAcceptanceCriteria(e.target.value)}
                    required
                    minLength={5}
                    placeholder="- Given… when… then…"
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label="Readiness Dependencies">
                <textarea
                    rows={2}
                    value={readinessDependencies}
                    onChange={(e) => setReadinessDependencies(e.target.value)}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label="Stakeholders Consulted">
                <TextInput
                    value={stakeholdersConsulted}
                    onChange={(e) => setStakeholdersConsulted(e.target.value)}
                    placeholder="e.g. Finance HOD, Operations Lead"
                />
            </WorkflowField>
            <WorkflowCheckbox
                label="Confirm Definition of Ready *"
                checked={dorConfirmed}
                onChange={setDorConfirmed}
                required
            />
        </WorkflowFormDialog>
    );
}
