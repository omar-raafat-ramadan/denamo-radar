'use client';

import type { JSX } from 'react';

import { useRequestWorkflowActions } from '../../hooks/useRequestWorkflowActions';
import type { Request } from '../../types/Request';
import type { RequestDetails } from '../../types/RequestDetails';

import AssessDialog from './dialogs/AssessDialog';
import CompleteDevelopmentDialog from './dialogs/CompleteDevelopmentDialog';
import DeclineDialog from './dialogs/DeclineDialog';
import FinalizeRequirementsDialog from './dialogs/FinalizeRequirementsDialog';
import PrioritizeDialog from './dialogs/PrioritizeDialog';
import { QaFailDialog, QaPassDialog } from './dialogs/QaDialogs';
import { CloseRequestDialog, RecordReleaseDialog, ReleaseApproveDialog } from './dialogs/ReleaseDialogs';
import ScheduleDevelopmentDialog from './dialogs/ScheduleDevelopmentDialog';
import TriageDialog from './dialogs/TriageDialog';
import { UatApproveDialog, UatRejectDialog } from './dialogs/UatDialogs';

export type WorkflowModalType =
    | 'triage'
    | 'decline'
    | 'assess'
    | 'prioritize'
    | 'finalize-requirements'
    | 'schedule-development'
    | 'complete-development'
    | 'qa-pass'
    | 'qa-fail'
    | 'uat-approve'
    | 'uat-reject'
    | 'release-approve'
    | 'record-release'
    | 'close-request'
    | null;

type RequestWorkflowDialogsProps = {
    request: Request | RequestDetails;
    activeModal: WorkflowModalType;
    onClose: () => void;
};

export default function RequestWorkflowDialogs({
    request,
    activeModal,
    onClose,
}: RequestWorkflowDialogsProps): JSX.Element | null {
    const actions = useRequestWorkflowActions(request.id);

    switch (activeModal) {
        case 'triage':
            return <TriageDialog request={request} action={actions.triage} onClose={onClose} />;
        case 'decline':
            return <DeclineDialog request={request} action={actions.decline} onClose={onClose} />;
        case 'assess':
            return <AssessDialog request={request} action={actions.assess} onClose={onClose} />;
        case 'prioritize':
            return <PrioritizeDialog request={request} action={actions.prioritize} onClose={onClose} />;
        case 'finalize-requirements':
            return (
                <FinalizeRequirementsDialog
                    request={request}
                    action={actions.finalizeRequirements}
                    onClose={onClose}
                />
            );
        case 'schedule-development':
            return (
                <ScheduleDevelopmentDialog
                    request={request}
                    action={actions.scheduleDevelopment}
                    onClose={onClose}
                />
            );
        case 'complete-development':
            return (
                <CompleteDevelopmentDialog
                    request={request}
                    action={actions.completeDevelopment}
                    onClose={onClose}
                />
            );
        case 'qa-pass':
            return <QaPassDialog action={actions.qaPass} onClose={onClose} />;
        case 'qa-fail':
            return <QaFailDialog action={actions.qaFail} onClose={onClose} />;
        case 'uat-approve':
            return <UatApproveDialog action={actions.uatApprove} onClose={onClose} />;
        case 'uat-reject':
            return <UatRejectDialog action={actions.uatReject} onClose={onClose} />;
        case 'release-approve':
            return <ReleaseApproveDialog action={actions.releaseApprove} onClose={onClose} />;
        case 'record-release':
            return <RecordReleaseDialog action={actions.recordRelease} onClose={onClose} />;
        case 'close-request':
            return <CloseRequestDialog action={actions.closeRequest} onClose={onClose} />;
        default:
            return null;
    }
}
