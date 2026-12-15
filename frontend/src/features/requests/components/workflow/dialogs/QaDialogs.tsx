'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import { useLocale } from '@/i18n/LocaleProvider';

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
    const { t } = useLocale();
    const d = t.dialogs;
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
            title={d.qaPassTitle}
            description={d.qaPassDesc}
            onSubmit={handleSubmit}
            submitLabel={d.qaPassSubmit}
            isPending={action.isPending}
            submitDisabled={!acceptanceVerified || !regressionDone}
        >
            <WorkflowCheckbox label={d.acceptanceVerified} checked={acceptanceVerified} onChange={setAcceptanceVerified} required />
            <WorkflowCheckbox label={d.regressionCompleted} checked={regressionDone} onChange={setRegressionDone} required />
            <WorkflowField label={d.qaNotes}>
                <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className={NATIVE_TEXTAREA_CLASS} />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}

type QaFailDialogProps = {
    action: ReturnType<typeof useRequestWorkflowActions>['qaFail'];
    onClose: () => void;
};

export function QaFailDialog({ action, onClose }: QaFailDialogProps): JSX.Element {
    const { t } = useLocale();
    const d = t.dialogs;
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
            title={d.qaFailTitle}
            description={d.qaFailDesc}
            onSubmit={handleSubmit}
            submitLabel={d.qaFailSubmit}
            submitVariant="destructive"
            isPending={action.isPending}
            submitDisabled={!failureDetails.trim()}
        >
            <WorkflowField label={d.failureDetails}>
                <textarea
                    rows={3}
                    value={failureDetails}
                    onChange={(e) => setFailureDetails(e.target.value)}
                    required
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
            <WorkflowField label={d.qaFailNotes}>
                <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className={NATIVE_TEXTAREA_CLASS} />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
