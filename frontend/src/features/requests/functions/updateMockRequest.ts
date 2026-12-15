import type { UpdateRequestRequestBody } from '../types/CreateRequestRequestBody';
import type { RequestUpserted } from '../types/RequestUpserted';

import { mockLatencyMs } from './createMockRequest';
import { applyRequestBody, buildSubmittedDecision, getMockRequestDetails, getSubmittedRouting, mockRoles, saveMockRequestDetails } from './mockRequestStore';

export async function updateMockRequest(id: string, { payload }: { payload: UpdateRequestRequestBody }): Promise<RequestUpserted> {
    await new Promise((resolve) => setTimeout(resolve, mockLatencyMs));

    const existing = getMockRequestDetails(id);
    if (!existing) throw new Error('Request not found');

    const updated = applyRequestBody(existing, payload, `${id}-${Date.now()}`);
    const isSubmittingDraft = existing.status === 'draft' && !payload.isDraft;

    if (!isSubmittingDraft) {
        saveMockRequestDetails(updated);
        const role = updated.status === 'draft' ? mockRoles.requester : mockRoles.hod;
        return { id, trackingId: updated.trackingId, title: updated.title, status: updated.status, currentOwner: { ...updated.currentOwner, role } };
    }

    const { status, currentOwner } = getSubmittedRouting(updated);
    const submitted = { ...updated, status, currentOwner: { id: currentOwner.id, name: currentOwner.name } };
    saveMockRequestDetails({ ...submitted, decisionHistory: buildSubmittedDecision(submitted) });

    return { id, trackingId: updated.trackingId, title: updated.title, status, currentOwner };
}
