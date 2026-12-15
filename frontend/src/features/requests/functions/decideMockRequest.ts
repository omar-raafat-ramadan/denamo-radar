import { currentUser, requestOwners } from '../constants/mockRequests';
import { getReasonOptions } from '@/features/rejection_reasons/functions/mockReasonStore';

import type { RequestDecisionRequestBody } from '../types/RequestDecisionRequestBody';
import type { RequestUpserted } from '../types/RequestUpserted';

import { mockLatencyMs } from './createMockRequest';
import { getMockRequestDetails, mockRoles, saveMockRequestDetails, toDecisionActor } from './mockRequestStore';

export async function decideMockRequest(id: string, { payload }: { payload: RequestDecisionRequestBody }): Promise<RequestUpserted> {
    await new Promise((resolve) => setTimeout(resolve, mockLatencyMs));

    const existing = getMockRequestDetails(id);
    if (!existing) throw new Error('Request not found');

    const isApproved = payload.decision === 'approved';
    const reason = getReasonOptions('hod_rejection').find((option) => option.id === payload.reasonId);
    if (!isApproved && !reason) throw new Error('Select a rejection reason.');

    // US-09: approve → Pending Tech Review, reject → HOD Rejection (back to the requester).
    const status = isApproved ? 'pending_tech_review' : 'hod_rejected';
    const nextOwner = isApproved
        ? toDecisionActor(requestOwners.tech, mockRoles.tech)
        : toDecisionActor(existing.requester, mockRoles.requester);
    const comment = isApproved ? payload.comment : [reason?.label, payload.comment].filter(Boolean).join(' — ');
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
                comment: comment || null,
                createdAt: now,
            },
            ...existing.decisionHistory,
        ],
    });

    return { id, trackingId: existing.trackingId, title: existing.title, status, currentOwner: nextOwner };
}
