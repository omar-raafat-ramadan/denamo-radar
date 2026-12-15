'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import TextInput from '@/components/ui/TextInput';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';

import {
    NATIVE_TEXTAREA_CLASS,
    WorkflowCheckbox,
    WorkflowField,
    WorkflowFormDialog,
} from './WorkflowDialogPrimitives';

type ReleaseApproveDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['releaseApprove'];
    onClose: () => void;
};

export function ReleaseApproveDialog({ action, onClose }: ReleaseApproveDialogProps): JSX.Element {
    const [notes, setNotes] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate({ ...(notes.trim() ? { notes: notes.trim() } : {}) }, { onSuccess: onClose });
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title="Authorize Production Release"
            description="Approve this request for production deployment."
            onSubmit={handleSubmit}
            submitLabel="Authorize Release"
            isPending={action.isPending}
        >
            <WorkflowField label="Authorization Notes (optional)">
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

type RecordReleaseDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['recordRelease'];
    onClose: () => void;
};

export function RecordReleaseDialog({ action, onClose }: RecordReleaseDialogProps): JSX.Element {
    const [releaseVersion, setReleaseVersion] = useState('');
    const [deploymentDate, setDeploymentDate] = useState('');
    const [releaseNotes, setReleaseNotes] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate(
            {
                releaseVersion: releaseVersion.trim(),
                ...(deploymentDate ? { deploymentDate: new Date(deploymentDate).toISOString() } : {}),
                ...(releaseNotes.trim() ? { releaseNotes: releaseNotes.trim() } : {}),
            },
            { onSuccess: onClose }
        );
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title="Record Production Release"
            description="Record the deployed release version and notify stakeholders."
            onSubmit={handleSubmit}
            submitLabel="Record Release"
            isPending={action.isPending}
            submitDisabled={!releaseVersion.trim()}
        >
            <WorkflowField label="Release Version *">
                <TextInput
                    value={releaseVersion}
                    onChange={(e) => setReleaseVersion(e.target.value)}
                    placeholder="e.g. v2.14.0"
                    required
                />
            </WorkflowField>
            <WorkflowField label="Deployment Date (optional)">
                <TextInput
                    type="datetime-local"
                    value={deploymentDate}
                    onChange={(e) => setDeploymentDate(e.target.value)}
                />
            </WorkflowField>
            <WorkflowField label="Release Notes (optional)">
                <textarea
                    rows={3}
                    value={releaseNotes}
                    onChange={(e) => setReleaseNotes(e.target.value)}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}

type CloseRequestDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['closeRequest'];
    onClose: () => void;
};

export function CloseRequestDialog({ action, onClose }: CloseRequestDialogProps): JSX.Element {
    const [prodVerified, setProdVerified] = useState(true);
    const [prodNotes, setProdNotes] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate(
            {
                productionVerified: prodVerified,
                ...(prodNotes.trim() ? { productionVerificationNotes: prodNotes.trim() } : {}),
            },
            { onSuccess: onClose }
        );
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title="Verify in Production & Close"
            description="Confirm production verification to close this request."
            onSubmit={handleSubmit}
            submitLabel="Close Request"
            isPending={action.isPending}
            submitDisabled={!prodVerified}
        >
            <WorkflowCheckbox
                label="Production verification completed *"
                checked={prodVerified}
                onChange={setProdVerified}
                required
            />
            <WorkflowField label="Verification Notes (optional)">
                <textarea
                    rows={3}
                    value={prodNotes}
                    onChange={(e) => setProdNotes(e.target.value)}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
