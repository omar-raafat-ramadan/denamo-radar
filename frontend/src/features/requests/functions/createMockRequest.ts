import { currentUser } from '../constants/mockRequests';
import type { CreateRequestRequestBody } from '../types/CreateRequestRequestBody';
import type { RequestDetails } from '../types/RequestDetails';
import type { RequestUpserted } from '../types/RequestUpserted';

import { applyRequestBody, buildSubmittedDecision, getNextMockRequestId, getSubmittedRouting, mockRoles, saveMockRequestDetails } from './mockRequestStore';

export const mockLatencyMs = 900;

export async function createMockRequest({ payload }: { payload: CreateRequestRequestBody }): Promise<RequestUpserted> {
    await new Promise((resolve) => setTimeout(resolve, mockLatencyMs));

    const id = getNextMockRequestId();
    const now = new Date().toISOString();
    const requester = { id: currentUser.id, name: currentUser.name };

    const empty: RequestDetails = {
        id,
        trackingId: `GP-${id.padStart(6, '0')}`,
        title: '',
        type: payload.requestType ?? 'defect',
        gearModule: payload.gearModule ?? 'other',
        businessImpact: payload.businessImpact ?? 'low',
        department: currentUser.department,
        status: 'draft',
        requester,
        currentOwner: requester,
        createdAt: now,
        updatedAt: now,
        otherModule: null,
        relatedRecordId: null,
        approvingHod: currentUser.approvingHod,
        defect: null,
        enhancement: null,
        attachments: [],
        decisionHistory: [],
        release: null,
        workflowData: {},
    };
    const details = applyRequestBody(empty, payload, id);

    if (payload.isDraft) {
        saveMockRequestDetails(details);
        return { id, trackingId: details.trackingId, title: details.title, status: 'draft', currentOwner: { ...requester, role: mockRoles.requester } };
    }

    const { status, currentOwner } = getSubmittedRouting(details);
    const submitted = { ...details, status, currentOwner: { id: currentOwner.id, name: currentOwner.name } };
    saveMockRequestDetails({ ...submitted, decisionHistory: buildSubmittedDecision(submitted) });

    return { id, trackingId: details.trackingId, title: details.title, status, currentOwner };
}
