'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';

import {
    NATIVE_TEXTAREA_CLASS,
    WorkflowCheckbox,
    WorkflowField,
    WorkflowFormDialog,
} from './WorkflowDialogPrimitives';

type QaPassDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['qaPass'];
    onClose: () => void;
};

export function QaPassDialog({ action, onClose }: QaPassDialogProps): JSX.Element {
    const [acceptanceVerified, setAcceptanceVerified] = useState(true);
    const [regressionDone, setRegressionDone] = useState(true);
    const [notes, setNotes] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate(
            {
                acceptanceCriteriaVerified: acceptanceVerified,
                regressionTestingCompleted: regressionDone,
                ...(notes.trim() ? { notes: notes.trim() } : {}),
            },
            { onSuccess: onClose }
        );
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title="Pass QA Verification"
            description="Confirm acceptance criteria and regression testing to move this request to Pending UAT."
            onSubmit={handleSubmit}
            submitLabel="Pass QA"
            isPending={action.isPending}
            submitDisabled={!acceptanceVerified || !regressionDone}
        >
            <WorkflowCheckbox
                label="Acceptance criteria verified *"
                checked={acceptanceVerified}
                onChange={setAcceptanceVerified}
                required
            />
            <WorkflowCheckbox
                label="Regression testing completed *"
                checked={regressionDone}
                onChange={setRegressionDone}
                required
            />
            <WorkflowField label="QA Notes (optional)">
                <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}

type QaFailDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['qaFail'];
    onClose: () => void;
};

export function QaFailDialog({ action, onClose }: QaFailDialogProps): JSX.Element {
    const [failureDetails, setFailureDetails] = useState('');
    const [notes, setNotes] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate(
            {
                failureDetails: failureDetails.trim(),
                ...(notes.trim() ? { notes: notes.trim() } : {}),
            },
            { onSuccess: onClose }
        );
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title="Fail QA Verification"
            description="Describe the failure details to return this request to In Progress for engineering rework."
            onSubmit={handleSubmit}
            submitLabel="Fail QA & Return"
            submitVariant="destructive"
            isPending={action.isPending}
            submitDisabled={!failureDetails.trim()}
        >
            <WorkflowField label="Failure Details *">
                <textarea
                    rows={3}
                    value={failureDetails}
                    onChange={(e) => setFailureDetails(e.target.value)}
                    required
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label="Environment / Additional Notes (optional)">
                <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
