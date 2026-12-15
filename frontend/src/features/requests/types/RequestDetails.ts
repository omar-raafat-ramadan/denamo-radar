import type {
    AffectedDepartmentOption,
    PrioritizationDecision,
    ReasonType,
    Request,
    RequestAction,
    RequestPerson,
} from './Request';

export type RequestAttachment = {
    id: string;
    originalName: string;
    mimeType: string;
    size: number;
    uploadedBy: RequestPerson;
    createdAt: string;
    downloadUrl: string;
};

export type RequestReleaseInfo = {
    version: string | null;
    notes: string | null;
    releasedAt: string | null;
};

export type RequestDecisionReason = {
    id: string;
    label: string;
    type: ReasonType;
};

export type RequestQaResult = {
    id: string;
    status: 'PASSED' | 'FAILED';
    acceptanceCriteriaVerified: boolean;
    regressionTestingCompleted: boolean;
    notes: string | null;
    failureDetails: string | null;
    testedBy: RequestPerson;
    createdAt: string;
};

export type RequestUatResult = {
    id: string;
    status: 'APPROVED' | 'REJECTED';
    feedback: string | null;
    decidedBy: RequestPerson;
    createdAt: string;
};

export type RequestDetails = Request & {
    requesterId: string;
    departmentId: string;
    approvingHodId: string | null;
    currentOwnerId: string | null;
    approvingHod: RequestPerson | null;
    gearModuleId: string | null;
    relatedRecordId: string | null;
    additionalNotes: string | null;

    // Defect fields
    affectedScreen: string | null;
    stepsToReproduce: string | null;
    actualResult: string | null;
    expectedResult: string | null;
    issueFrequency: string | null;
    whoIsAffected: string | null;
    deviceBrowser: string | null;
    workaroundAvailable: boolean | null;
    workaroundDescription: string | null;

    // Feature fields
    currentProcessPainPoint: string | null;
    requestedFunctionality: string | null;
    expectedBusinessOutcome: string | null;
    affectedDepartments: AffectedDepartmentOption[];
    affectedDepartmentsOther: string | null;
    preferredDeliveryDate: string | null;
    businessDeadlineReason: string | null;

    // HOD & Triage
    hodDecisionBy: RequestPerson | null;
    hodDecisionAt: string | null;
    triagedBy: RequestPerson | null;
    triagedAt: string | null;
    assignedTeam: string | null;
    triageNotes: string | null;

    // Technical Assessment
    isReproducible: boolean | null;
    reproducibilityNotes: string | null;
    technicalImpact: string | null;
    technicalRisks: string | null;
    technicalDependencies: string | null;
    estimatedEffort: string | null;
    assessedBy: RequestPerson | null;
    assessedAt: string | null;

    // Prioritization
    prioritizationDecision: PrioritizationDecision | null;
    prioritizedBy: RequestPerson | null;
    prioritizedAt: string | null;
    deferralReason: string | null;

    // Requirements Readiness
    finalizedSpecification: string | null;
    acceptanceCriteria: string | null;
    readinessDependencies: string | null;
    definitionOfReadyConfirmed: boolean;
    stakeholdersConsulted: string | null;
    plannedBy: RequestPerson | null;
    plannedAt: string | null;

    // Development Scheduling & Progress
    targetStartDate: string | null;
    targetCompletionDate: string | null;
    developmentNotes: string | null;
    assignedDeveloperId: string | null;
    scheduledBy: RequestPerson | null;
    scheduledAt: string | null;
    developmentStartedAt: string | null;
    implementationCompleted: boolean;
    implementationNotes: string | null;
    pullRequestUrl: string | null;
    codeReviewCompleted: boolean;
    codeReviewNotes: string | null;
    developmentCompletedAt: string | null;

    // Decision, Verification & Release
    decisionReason: RequestDecisionReason | null;
    decisionComment: string | null;
    uatApprovedBy?: RequestPerson | null;
    uatApprovedAt?: string | null;
    releaseApprovedBy?: RequestPerson | null;
    releaseApprovedAt?: string | null;
    releaseApprovalNotes?: string | null;
    releasedBy?: RequestPerson | null;
    releaseVersion: string | null;
    releaseNotes: string | null;
    releasedAt: string | null;
    releaseInfo: RequestReleaseInfo | null;
    productionVerified?: boolean;
    productionVerificationNotes?: string | null;
    closedBy?: RequestPerson | null;
    closedAt?: string | null;
    qaResults?: RequestQaResult[];
    uatResults?: RequestUatResult[];

    attachments: RequestAttachment[];
    availableActions: RequestAction[];
};

export type RequestFormContext = {
    requester: {
        id: string;
        name: string | null;
        email: string;
    };
    department: {
        id: string;
        name: string;
    };
    approvingHod: RequestPerson | null;
};
