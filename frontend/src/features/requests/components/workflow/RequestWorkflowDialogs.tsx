'use client';

import type { JSX } from 'react';

import AssessDialog from './dialogs/AssessDialog';
import CloseRequestDialog from './dialogs/CloseRequestDialog';
import CompleteDevelopmentDialog from './dialogs/CompleteDevelopmentDialog';
import DeclineDialog from './dialogs/DeclineDialog';
import FinalizeRequirementsDialog from './dialogs/FinalizeRequirementsDialog';
import PrioritizeDialog from './dialogs/PrioritizeDialog';
import QaFailDialog from './dialogs/QaFailDialog';
import QaPassDialog from './dialogs/QaPassDialog';
import RecordReleaseDialog from './dialogs/RecordReleaseDialog';
import ReleaseApproveDialog from './dialogs/ReleaseApproveDialog';
import ScheduleDevelopmentDialog from './dialogs/ScheduleDevelopmentDialog';
import TriageDialog from './dialogs/TriageDialog';
import UatApproveDialog from './dialogs/UatApproveDialog';
import UatRejectDialog from './dialogs/UatRejectDialog';
import type { WorkflowDialogProps, WorkflowModalType } from './dialogs/workflowDialog.types';

const WORKFLOW_DIALOGS: Record<NonNullable<WorkflowModalType>, (props: WorkflowDialogProps) => JSX.Element> = {
    triage: TriageDialog,
    decline: DeclineDialog,
    assess: AssessDialog,
    prioritize: PrioritizeDialog,
    'finalize-requirements': FinalizeRequirementsDialog,
    'schedule-development': ScheduleDevelopmentDialog,
    'complete-development': CompleteDevelopmentDialog,
    'qa-pass': QaPassDialog,
    'qa-fail': QaFailDialog,
    'uat-approve': UatApproveDialog,
    'uat-reject': UatRejectDialog,
    'release-approve': ReleaseApproveDialog,
    'record-release': RecordReleaseDialog,
    'close-request': CloseRequestDialog,
};

type RequestWorkflowDialogsProps = WorkflowDialogProps & {
    activeModal: WorkflowModalType;
};

/** Mounts only the active workflow dialog so each one loads its own data and starts with fresh form state. */
export default function RequestWorkflowDialogs({
    request,
    activeModal,
    onClose,
}: RequestWorkflowDialogsProps): JSX.Element | null {
    if (!activeModal) return null;

    const ActiveDialog = WORKFLOW_DIALOGS[activeModal];
    return <ActiveDialog request={request} onClose={onClose} />;
}
