export const departmentsRoutes = {
    api: {
        base: (): string => '/departments',
        details: (id: string): string => `/departments/${id}`,
    },
    pages: {
        list: (): string => '/departments',
        details: (id: string): string => `/departments/${id}`,
    },
};

export const departmentsQueryKey = [departmentsRoutes.api.base()];
export const departmentDetailsQueryKey = (id: string): string[] => [departmentsRoutes.api.details(id)];
