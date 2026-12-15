import type { WorkflowStageId } from '@/features/requests/types/WorkflowStage';

export const qaRoutes = {
    pages: {
        queues: (stageId?: WorkflowStageId): string => (stageId ? `/qa?stage=${stageId}` : '/qa'),
    },
};
