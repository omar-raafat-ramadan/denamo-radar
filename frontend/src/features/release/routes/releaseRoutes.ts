export const releaseRoutes = {
    pages: {
        queues: (stageId?: string) => (stageId ? `/release?stage=${stageId}` : '/release'),
    },
};
