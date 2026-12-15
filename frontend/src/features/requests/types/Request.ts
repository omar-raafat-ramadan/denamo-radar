import type {
    AffectedDepartmentOption,
    BusinessImpact,
    ReasonType,
    TechnicalSeverity,
} from '@/features/master-data/types/MasterData';
import type { UserRole } from '@/modules/auth/enums/UserRole';

export type { AffectedDepartmentOption, BusinessImpact, ReasonType, TechnicalSeverity };

export type RequestType = 'DEFECT' | 'FEATURE';

export type RequestStatus =
    | 'DRAFT'
    | 'PENDING_HOD_APPROVAL'
    | 'PENDING_TECH_REVIEW'
    | 'UNDER_ASSESSMENT'
    | 'ASSESSED'
    | 'APPROVED_FOR_PLANNING'
    | 'PLANNED'
    | 'HOD_REJECTED'
    | 'PENDING_PRODUCT_TRIAGE'
    | 'FEATURE_DECLINED'
    | 'DEFECT_DECLINED'
    | 'DEFERRED'
    | 'IN_PROGRESS'
    | 'IN_QA'
    | 'PENDING_UAT'
    | 'READY_FOR_RELEASE'
    | 'PENDING_RELEASE_APPROVAL'
    | 'RELEASED'
    | 'CLOSED';

export type RequestPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type PrioritizationDecision = 'APPROVE' | 'DEFER' | 'DECLINE';
export type DevelopmentPlanType = 'BACKLOG' | 'SPRINT';

export type RequestAction =
    | 'EDIT'
    | 'SUBMIT'
    | 'DELETE_DRAFT'
    | 'UPLOAD_ATTACHMENT'
    | 'HOD_APPROVE'
    | 'HOD_REJECT'
    | 'PRODUCT_TRIAGE'
    | 'DECLINE_REQUEST'
    | 'TECH_ASSESS'
    | 'PRIORITIZE'
    | 'FINALIZE_REQUIREMENTS'
    | 'SCHEDULE_DEVELOPMENT'
    | 'START_IMPLEMENTATION'
    | 'COMPLETE_DEVELOPMENT'
    | 'QA_TEST'
    | 'UAT_VERIFY'
    | 'APPROVE_RELEASE'
    | 'RECORD_RELEASE'
    | 'CLOSE_REQUEST';

export type RequestPerson = {
    id: string;
    name: string | null;
    email: string;
    role: UserRole;
};

export type RequestGearModule = {
    id: string;
    name: string;
    isOther: boolean;
};

export type RequestDepartment = {
    id: string;
    name: string;
    hodId?: string | null;
};

export type Request = {
    id: string;
    trackingId: string | null;
    type: RequestType;
    status: RequestStatus;
    title: string | null;
    businessImpact: BusinessImpact | null;
    technicalSeverity: TechnicalSeverity | null;
    priority: RequestPriority | null;
    developmentPlanType: DevelopmentPlanType | null;
    sprintName: string | null;
    assignedDeveloper: RequestPerson | null;
    gearModule: RequestGearModule | null;
    gearModuleOther: string | null;
    requester: RequestPerson;
    department: RequestDepartment;
    currentOwner: RequestPerson | null;
    _count?: { attachments: number };
    hodApprovedAt: string | null;
    releaseApprovedAt?: string | null;
    submittedAt: string | null;
    createdAt: string;
    updatedAt: string;
    isPendingApproval?: boolean;
    isExpeditedCriticalDefect?: boolean;
};
