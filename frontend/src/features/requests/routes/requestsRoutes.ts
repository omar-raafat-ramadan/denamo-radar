export const requestsRoutes = {
    api: {
        base: (): string => '/requests',
        details: (id: string): string => `/requests/${id}`,
        decision: (id: string): string => `/requests/${id}/decision`,
        approvals: (): string => '/requests/approvals',
        workflow: (): string => '/requests/workflow',
        workflowStage: (id: string, stageId: string): string => `/requests/${id}/workflow/${stageId}`,
    },
    pages: {
        list: (): string => '/',
        create: (): string => '/requests/new',
        details: (id: string): string => `/requests/${id}`,
        edit: (id: string): string => `/requests/${id}/edit`,
        approvals: (): string => '/approvals',
    },
};
