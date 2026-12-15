import type { Request } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';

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

export type WorkflowDialogProps = {
    request: Request | RequestDetails;
    onClose: () => void;
};
