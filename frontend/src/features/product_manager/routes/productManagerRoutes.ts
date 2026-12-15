export const productManagerRoutes = {
    pages: {
        queues: (stageId?: string) => (stageId ? `/product-manager?stage=${stageId}` : '/product-manager'),
    },
};
