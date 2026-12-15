import type { UserRole } from '@/modules/auth/enums/UserRole';

export const adminRoutes = {
    api: {
        users: (): string => '/users',
        user: (id: string): string => `/users/${id}`,
        userRole: (id: string): string => `/users/${id}/role`,
        userStatus: (id: string): string => `/users/${id}/status`,
        departments: (): string => '/departments',
        department: (id: string): string => `/departments/${id}`,
        departmentHod: (id: string): string => `/departments/${id}/hod`,
        departmentsByHod: (userId: string): string => `/departments/hod/${userId}`,
        roles: (): string => '/roles',
        permissions: (): string => '/roles/permissions',
        rolePermissions: (role: UserRole): string => `/roles/${role}/permissions`,
    },
    pages: {
        users: (): string => '/admin/users',
        departments: (): string => '/admin/departments',
        roles: (): string => '/admin/roles',
    },
};
