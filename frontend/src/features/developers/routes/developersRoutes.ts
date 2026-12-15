export const developersRoutes = {
    pages: {
        queues: (stageId?: string) => (stageId ? `/developers?stage=${stageId}` : '/developers'),
    },
};
