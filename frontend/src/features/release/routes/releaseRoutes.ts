import type { WorkflowStageId } from '@/features/requests/types/WorkflowStage';

export const releaseRoutes = {
    pages: {
        queues: (stageId?: WorkflowStageId): string => (stageId ? `/release?stage=${stageId}` : '/release'),
    },
};
