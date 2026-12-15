import type { WorkflowRequest, WorkflowStage } from '../types/WorkflowStage';

/** Requests waiting at a stage, oldest first. */
export function getWorkflowQueue(stage: WorkflowStage, requests: WorkflowRequest[]): WorkflowRequest[] {
    return requests.filter((request) => stage.isInQueue(request, request.workflowData)).sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
}
