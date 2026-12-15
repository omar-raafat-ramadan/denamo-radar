export const qaRoutes = {
    pages: {
        queues: (stageId?: string) => (stageId ? `/qa?stage=${stageId}` : '/qa'),
    },
};
