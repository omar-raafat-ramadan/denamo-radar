export const departmentsRoutes = {
    api: {
        base: (): string => '/departments',
        details: (id: string): string => `/departments/${id}`,
    },
    pages: {
        list: (): string => '/departments',
    },
};

export const departmentsQueryKey = [departmentsRoutes.api.base()];
