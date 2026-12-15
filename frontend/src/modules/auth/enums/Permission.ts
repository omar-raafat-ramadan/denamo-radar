export enum Permission {
    // Users & Roles
    USERS_READ = 'users:read',
    USERS_MANAGE = 'users:manage',
    ROLES_READ = 'roles:read',
    ROLES_MANAGE = 'roles:manage',

    // Departments
    DEPARTMENTS_READ = 'departments:read',
    DEPARTMENTS_MANAGE = 'departments:manage',

    // Master Data
    MASTER_DATA_READ = 'master-data:read',
    MASTER_DATA_MANAGE = 'master-data:manage',

    // Requests
    REQUESTS_CREATE = 'requests:create',
    REQUESTS_READ_OWN = 'requests:read:own',
    REQUESTS_READ_DEPARTMENT = 'requests:read:department',
    REQUESTS_READ_ALL = 'requests:read:all',
    REQUESTS_APPROVE_BUSINESS = 'requests:approve:business',
    REQUESTS_TRIAGE_PRODUCT = 'requests:triage:product',
    REQUESTS_ASSESS_TECHNICAL = 'requests:assess:technical',
    REQUESTS_APPROVE_RELEASE = 'requests:approve:release',
    REQUESTS_IMPLEMENT = 'requests:implement',
    REQUESTS_TEST = 'requests:test',
    REQUESTS_UAT = 'requests:uat',
}
