import type { WorkflowStageId } from '@/features/requests/types/WorkflowStage';

export const developersRoutes = {
    pages: {
        queues: (stageId?: WorkflowStageId): string => (stageId ? `/developers?stage=${stageId}` : '/developers'),
    },
};
