'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import TextInput from '@/components/ui/TextInput';
import { useLocale } from '@/i18n/LocaleProvider';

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
    const { t } = useLocale();
    const d = t.dialogs;
    const [notes, setNotes] = useState('');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate({ ...(notes.trim() ? { notes: notes.trim() } : {}) }, { onSuccess: onClose });
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            title={d.releaseApproveTitle}
            description={d.releaseApproveDesc}
            onSubmit={handleSubmit}
            submitLabel={d.releaseApproveSubmit}
            isPending={action.isPending}
        >
            <WorkflowField label={d.authorizationNotes}>
                <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className={NATIVE_TEXTAREA_CLASS} />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}

type RecordReleaseDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['recordRelease'];
    onClose: () => void;
};

export function RecordReleaseDialog({ action, onClose }: RecordReleaseDialogProps): JSX.Element {
    const { t } = useLocale();
    const d = t.dialogs;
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
            title={d.recordReleaseTitle}
            description={d.recordReleaseDesc}
            onSubmit={handleSubmit}
            submitLabel={d.recordReleaseSubmit}
            isPending={action.isPending}
            submitDisabled={!releaseVersion.trim()}
        >
            <WorkflowField label={d.releaseVersion}>
                <TextInput
                    value={releaseVersion}
                    onChange={(e) => setReleaseVersion(e.target.value)}
                    placeholder={d.releaseVersionPlaceholder}
                    required
                />
            </WorkflowField>
            <WorkflowField label={d.deploymentDate}>
                <TextInput type="datetime-local" value={deploymentDate} onChange={(e) => setDeploymentDate(e.target.value)} />
            </WorkflowField>
            <WorkflowField label={d.releaseNotes}>
                <textarea rows={3} value={releaseNotes} onChange={(e) => setReleaseNotes(e.target.value)} className={NATIVE_TEXTAREA_CLASS} />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}

type CloseRequestDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['closeRequest'];
    onClose: () => void;
};

export function CloseRequestDialog({ action, onClose }: CloseRequestDialogProps): JSX.Element {
    const { t } = useLocale();
    const d = t.dialogs;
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
            title={d.closeTitle}
            description={d.closeDesc}
            onSubmit={handleSubmit}
            submitLabel={d.closeSubmit}
            isPending={action.isPending}
            submitDisabled={!prodVerified}
        >
            <WorkflowCheckbox label={d.productionVerified} checked={prodVerified} onChange={setProdVerified} required />
            <WorkflowField label={d.verificationNotes}>
                <textarea rows={3} value={prodNotes} onChange={(e) => setProdNotes(e.target.value)} className={NATIVE_TEXTAREA_CLASS} />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
