import { queryClient } from '@/core/http/config';

import { workflowRequestsQueryKey } from '../hooks/useFetchWorkflowRequests';

import { getMockWorkflowRequests } from './getMockWorkflowRequests';

/** Dummy mode only: re-reads the in-memory store so workflow queues and sidebar counts follow any request change. */
export function syncWorkflowRequests(): void {
    queryClient.setQueryData(workflowRequestsQueryKey, { data: getMockWorkflowRequests() });
}
