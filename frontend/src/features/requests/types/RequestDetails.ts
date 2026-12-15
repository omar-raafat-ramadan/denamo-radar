import type { Request, RequestPerson, RequestStatus } from './Request';
import type { RequestFormValues } from './RequestFormValues';

export type RequestAttachment = {
    id: string;
    name: string;
    size: number;
    mimeType: string;
    category: 'evidence' | 'supporting';
    url: string | null;
};

export type RequestDecisionAction = 'submitted' | 'approved' | 'rejected' | 'expedited' | 'assigned' | 'status_changed' | 'released';

export type RequestDecision = {
    id: string;
    action: RequestDecisionAction;
    status: RequestStatus;
    actor: RequestPerson & { role: string };
    comment: string | null;
    createdAt: string;
};

export type RequestRelease = {
    version: string;
    releaseDate: string;
    notes: string | null;
};

export type DefectDetails = Pick<
    RequestFormValues,
    | 'affectedScreen'
    | 'stepsToReproduce'
    | 'actualResult'
    | 'expectedResult'
    | 'issueFrequency'
    | 'affectedUsers'
    | 'workaroundAvailable'
    | 'workaroundDescription'
    | 'deviceBrowser'
    | 'additionalNotes'
>;

export type EnhancementDetails = Pick<
    RequestFormValues,
    'currentProcess' | 'requestedFunctionality' | 'expectedBusinessOutcome' | 'affectedDepartments' | 'businessDeadlineReason' | 'additionalDetails'
> & {
    preferredDeliveryDate: string | null;
};

export type RequestDetails = Request & {
    otherModule: string | null;
    relatedRecordId: string | null;
    approvingHod: RequestPerson;
    defect: DefectDetails | null;
    enhancement: EnhancementDetails | null;
    attachments: RequestAttachment[];
    decisionHistory: RequestDecision[];
    release: RequestRelease | null;
};
