import type { VerticalStep, VerticalStepState } from '@/components/ui/VerticalStepper';

import type { RequestStatus } from '../types/Request';
import type { RequestDetails } from '../types/RequestDetails';

import { isExpeditedCriticalDefect } from './requestPermissions';

type StageId = 'submitted' | 'hod' | 'triage' | 'assessment' | 'planning' | 'development' | 'qa' | 'release';

const STAGE_BY_STATUS: Record<RequestStatus, StageId> = {
    DRAFT: 'submitted',
    PENDING_HOD_APPROVAL: 'hod',
    HOD_REJECTED: 'hod',
    PENDING_TECH_REVIEW: 'triage',
    PENDING_PRODUCT_TRIAGE: 'triage',
    FEATURE_DECLINED: 'triage',
    DEFECT_DECLINED: 'triage',
    UNDER_ASSESSMENT: 'assessment',
    ASSESSED: 'assessment',
    DEFERRED: 'assessment',
    APPROVED_FOR_PLANNING: 'planning',
    PLANNED: 'planning',
    IN_PROGRESS: 'development',
    IN_QA: 'qa',
    PENDING_UAT: 'qa',
    READY_FOR_RELEASE: 'release',
    PENDING_RELEASE_APPROVAL: 'release',
    RELEASED: 'release',
    CLOSED: 'release',
};

const TERMINAL_REJECTED: RequestStatus[] = ['HOD_REJECTED', 'FEATURE_DECLINED', 'DEFECT_DECLINED'];

export function getRequestWorkflow(request: RequestDetails): VerticalStep[] {
    const expedited = isExpeditedCriticalDefect(request);
    const requesterName = request.requester.name || request.requester.email;
    const hodName = request.approvingHod?.name || request.approvingHod?.email || 'Unassigned';

    const stages: { id: StageId; title: string; description?: string }[] = [
        {
            id: 'submitted',
            title: 'Submitted',
            description: request.status === 'DRAFT' ? 'Draft · not submitted yet' : `By ${requesterName}`,
        },
        ...(expedited ? [] : [{ id: 'hod' as const, title: 'HOD Approval', description: hodName }]),
        { id: 'triage', title: 'Tech Triage' },
        { id: 'assessment', title: 'Technical Assessment & Prioritization' },
        { id: 'planning', title: 'Requirements & Planning' },
        { id: 'development', title: 'Development' },
        { id: 'qa', title: 'QA & Business UAT' },
        {
            id: 'release',
            title: 'Release & Closure',
            description: request.releaseInfo?.version ?? undefined,
        },
    ];

    const isRejected = TERMINAL_REJECTED.includes(request.status);
    const activeStage = STAGE_BY_STATUS[request.status];
    const activeIndex = Math.max(0, stages.findIndex((stage) => stage.id === activeStage));

    return stages.map((stage, index) => {
        let state: VerticalStepState = index < activeIndex ? 'complete' : index === activeIndex ? 'current' : 'upcoming';
        if (index === activeIndex && isRejected) state = 'rejected';
        if (index === activeIndex && request.status === 'CLOSED') state = 'complete';

        const ownerName = request.currentOwner?.name || request.currentOwner?.email;
        const description =
            state === 'current' && request.status !== 'DRAFT' && ownerName ? `With ${ownerName}` : stage.description;

        return { id: stage.id, title: stage.title, description, state };
    });
}
