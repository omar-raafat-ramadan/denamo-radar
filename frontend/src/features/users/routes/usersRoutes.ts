export const usersRoutes = {
    api: {
        base: (): string => '/users',
        details: (id: string): string => `/users/${id}`,
        status: (id: string): string => `/users/${id}/status`,
    },
    pages: {
        list: (): string => '/users',
    },
};

export const usersQueryKey = [usersRoutes.api.base()];
