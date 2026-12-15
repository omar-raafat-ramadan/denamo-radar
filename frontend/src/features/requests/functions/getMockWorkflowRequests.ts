import { mockRequests } from '../constants/mockRequests';
import type { WorkflowRequest } from '../types/WorkflowStage';

import { getMockRequestDetails } from './mockRequestStore';

export function getMockWorkflowRequests(): WorkflowRequest[] {
    return mockRequests.map((request) => ({ ...request, workflowData: getMockRequestDetails(request.id)?.workflowData ?? {} }));
}
