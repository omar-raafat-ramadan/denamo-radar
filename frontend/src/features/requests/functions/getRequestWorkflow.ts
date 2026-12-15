import type { VerticalStep, VerticalStepState } from '@/components/ui/VerticalStepper';

import type { RequestStatus } from '../types/Request';
import type { RequestDetails } from '../types/RequestDetails';

import { isExpedited } from './mockRequestStore';

type StageId = 'submitted' | 'hod' | 'assessment' | 'development' | 'uat' | 'closed';

const stageByStatus: Record<Exclude<RequestStatus, 'rejected' | 'hod_rejected'>, StageId> = {
    draft: 'submitted',
    pending_hod_approval: 'hod',
    pending_tech_review: 'assessment',
    under_assessment: 'assessment',
    approved: 'development',
    in_progress: 'development',
    in_uat: 'uat',
    closed: 'closed',
};

/** Maps a request's status onto the delivery stages it goes through. Expedited critical defects skip HOD approval. */
export function getRequestWorkflow(request: RequestDetails): VerticalStep[] {
    const expedited = isExpedited(request);
    const stages: { id: StageId; title: string; description?: string }[] = [
        { id: 'submitted', title: 'Submitted', description: request.status === 'draft' ? 'Draft · not submitted yet' : `By ${request.requester.name}` },
        ...(expedited ? [] : [{ id: 'hod' as const, title: 'HOD approval', description: request.approvingHod.name }]),
        { id: 'assessment', title: request.type === 'defect' ? 'Technology triage' : 'Product assessment' },
        { id: 'development', title: 'Development' },
        { id: 'uat', title: 'User acceptance testing' },
        { id: 'closed', title: 'Released & closed', description: request.release?.version },
    ];

    const isRejected = request.status === 'rejected' || request.status === 'hod_rejected';
    const activeStage: StageId =
        request.status === 'rejected' || request.status === 'hod_rejected' ? (expedited ? 'assessment' : 'hod') : stageByStatus[request.status];
    const activeIndex = stages.findIndex((stage) => stage.id === activeStage);

    return stages.map((stage, index) => {
        let state: VerticalStepState = index < activeIndex ? 'complete' : index === activeIndex ? 'current' : 'upcoming';
        if (index === activeIndex && isRejected) state = 'rejected';
        if (index === activeIndex && request.status === 'closed') state = 'complete';

        const description = state === 'current' && request.status !== 'draft' ? `With ${request.currentOwner.name}` : stage.description;
        return { id: stage.id, title: stage.title, description, state };
    });
}
