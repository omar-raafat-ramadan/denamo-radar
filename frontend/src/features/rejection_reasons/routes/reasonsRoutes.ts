export const reasonsRoutes = {
    api: {
        base: (): string => '/reasons',
        details: (id: string): string => `/reasons/${id}`,
    },
    pages: {
        list: (): string => '/rejection-reasons',
    },
};

export const reasonsQueryKey = [reasonsRoutes.api.base()];
