import type { WorkflowStageId } from '@/features/requests/types/WorkflowStage';

export const productManagerRoutes = {
    pages: {
        queues: (stageId?: WorkflowStageId): string => (stageId ? `/product-manager?stage=${stageId}` : '/product-manager'),
    },
};
