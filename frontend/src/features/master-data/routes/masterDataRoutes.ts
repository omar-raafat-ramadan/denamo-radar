export const masterDataRoutes = {
    api: {
        businessImpacts: (): string => '/master-data/business-impacts',
        affectedDepartments: (): string => '/master-data/affected-departments',
        reasonTypes: (): string => '/master-data/reason-types',
        gearModules: (): string => '/gear-modules',
        gearModule: (id: string): string => `/gear-modules/${id}`,
        reasons: (): string => '/reasons',
        reason: (id: string): string => `/reasons/${id}`,
    },
    pages: {
        admin: (): string => '/admin/master-data',
    },
};
