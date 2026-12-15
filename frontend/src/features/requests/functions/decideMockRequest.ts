import { currentUser, requestOwners } from '../constants/mockRequests';
import type { RequestDecisionRequestBody } from '../types/RequestDecisionRequestBody';
import type { RequestUpserted } from '../types/RequestUpserted';

import { mockLatencyMs } from './createMockRequest';
import { getMockRequestDetails, mockRoles, saveMockRequestDetails, toDecisionActor } from './mockRequestStore';

export async function decideMockRequest(id: string, { payload }: { payload: RequestDecisionRequestBody }): Promise<RequestUpserted> {
    await new Promise((resolve) => setTimeout(resolve, mockLatencyMs));

    const existing = getMockRequestDetails(id);
    if (!existing) throw new Error('Request not found');

    const isApproved = payload.decision === 'approved';
    const status = isApproved ? 'under_assessment' : 'rejected';
    const nextOwner = isApproved
        ? existing.type === 'defect'
            ? toDecisionActor(requestOwners.tech, mockRoles.tech)
            : toDecisionActor(requestOwners.analyst, mockRoles.analyst)
        : toDecisionActor(existing.requester, mockRoles.requester);
    const now = new Date().toISOString();

    saveMockRequestDetails({
        ...existing,
        status,
        currentOwner: { id: nextOwner.id, name: nextOwner.name },
        updatedAt: now,
        decisionHistory: [
            {
                id: `${id}-${payload.decision}-${now}`,
                action: payload.decision,
                status,
                actor: toDecisionActor(currentUser, mockRoles.hod),
                comment: payload.comment || null,
                createdAt: now,
            },
            ...existing.decisionHistory,
        ],
    });

    return { id, trackingId: existing.trackingId, status, currentOwner: nextOwner };
}
