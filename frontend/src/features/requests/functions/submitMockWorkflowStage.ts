import { currentUser, requestOwners } from '../constants/mockRequests';
import type { RequestPerson } from '../types/Request';
import type { RequestDetails } from '../types/RequestDetails';
import type { RequestUpserted } from '../types/RequestUpserted';
import type { WorkflowOwner, WorkflowStage, WorkflowStageRequestBody, WorkflowValues } from '../types/WorkflowStage';

import { buildWorkflowDefaultValues } from './buildWorkflowDefaultValues';
import { mockLatencyMs } from './createMockRequest';
import { getMockRequestDetails, mockRoles, saveMockRequestDetails, toAttachments, toDecisionActor } from './mockRequestStore';
import { pickVisibleValues, validateWorkflowValues } from './validateWorkflowValues';

const ownerPeople: Record<Exclude<WorkflowOwner, 'requester'>, RequestPerson> = {
    hod: requestOwners.hod,
    tech: requestOwners.tech,
    analyst: requestOwners.analyst,
    dev: requestOwners.dev,
    qa: requestOwners.qa,
};

export async function submitMockWorkflowStage(id: string, stage: WorkflowStage, { payload }: { payload: WorkflowStageRequestBody }): Promise<RequestUpserted> {
    await new Promise((resolve) => setTimeout(resolve, mockLatencyMs));

    const existing = getMockRequestDetails(id);
    if (!existing) throw new Error('Request not found');

    const context = { request: existing, details: existing, data: existing.workflowData };
    const values = pickVisibleValues(stage, { ...buildWorkflowDefaultValues(stage, context), ...payload.values }, context);

    const [firstError] = Object.values(validateWorkflowValues(stage, values, context));
    if (firstError) throw new Error(firstError);

    const outcome = stage.resolve(values, context);
    if (!outcome) throw new Error('Choose an outcome before submitting.');

    const now = new Date().toISOString();
    const owner = outcome.owner === 'requester' ? existing.requester : ownerPeople[outcome.owner];
    const nextOwner = toDecisionActor(owner, mockRoles[outcome.owner]);

    // Files go onto the request; everything else is kept as the stage record.
    const recordedValues: WorkflowValues = {};
    const newAttachments = stage.fields.flatMap((field) => {
        const value = values[field.name];
        if (field.kind !== 'file') {
            if (field.kind !== 'readonly' && value !== undefined) recordedValues[field.name] = value;
            return [];
        }
        return toAttachments(Array.isArray(value) ? (value as File[]) : [], stage.attachmentCategory ?? 'supporting', `${id}-${stage.id}-${field.name}`);
    });

    const updated: RequestDetails = {
        ...existing,
        status: outcome.status,
        currentOwner: { id: nextOwner.id, name: nextOwner.name },
        updatedAt: now,
        attachments: [...existing.attachments, ...newAttachments],
        workflowData: { ...existing.workflowData, [stage.id]: recordedValues },
        decisionHistory: [
            {
                id: `${id}-${stage.id}-${now}`,
                action: outcome.action,
                status: outcome.status,
                actor: toDecisionActor(currentUser, stage.actorRole),
                comment: outcome.comment,
                createdAt: now,
            },
            ...existing.decisionHistory,
        ],
    };
    saveMockRequestDetails(stage.applyToDetails?.(updated, values) ?? updated);

    return { id, trackingId: existing.trackingId, title: existing.title, status: outcome.status, currentOwner: nextOwner };
}
