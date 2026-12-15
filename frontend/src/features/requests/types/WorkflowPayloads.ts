import type {
    DevelopmentPlanType,
    PrioritizationDecision,
    RequestPriority,
    TechnicalSeverity,
} from './Request';

export type TriagePayload = {
    gearModuleId?: string;
    gearModuleOther?: string;
    technicalSeverity?: TechnicalSeverity;
    assignedTeam?: string;
    triageNotes?: string;
};

export type DeclinePayload = {
    reasonId: string;
    comment?: string;
};

export type AssessPayload = {
    isReproducible?: boolean;
    reproducibilityNotes?: string;
    technicalImpact: string;
    technicalRisks?: string;
    technicalDependencies?: string;
    estimatedEffort: string;
    technicalSeverity: TechnicalSeverity;
};

export type PrioritizePayload = {
    decision: PrioritizationDecision;
    priority?: RequestPriority;
    deferralReason?: string;
    reasonId?: string;
    comment?: string;
};

export type FinalizeRequirementsPayload = {
    finalizedSpecification: string;
    acceptanceCriteria: string;
    readinessDependencies?: string;
    definitionOfReadyConfirmed: boolean;
    stakeholdersConsulted?: string;
};

export type ScheduleDevelopmentPayload = {
    developmentPlanType: DevelopmentPlanType;
    sprintName?: string;
    assignedDeveloperId?: string;
    targetStartDate?: string;
    targetCompletionDate?: string;
    developmentNotes?: string;
};

export type CompleteDevelopmentPayload = {
    implementationCompleted: boolean;
    codeReviewCompleted: boolean;
    implementationNotes?: string;
    pullRequestUrl?: string;
    codeReviewNotes?: string;
};

export type QaPassPayload = {
    acceptanceCriteriaVerified: boolean;
    regressionTestingCompleted: boolean;
    notes?: string;
};

export type QaFailPayload = {
    failureDetails: string;
    notes?: string;
};

export type UatApprovePayload = {
    feedback?: string;
};

export type UatRejectPayload = {
    feedback: string;
};

export type ReleaseApprovePayload = {
    notes?: string;
};

export type RecordReleasePayload = {
    releaseVersion: string;
    deploymentDate?: string;
    releaseNotes?: string;
};

export type CloseRequestPayload = {
    productionVerified: boolean;
    productionVerificationNotes?: string;
};
