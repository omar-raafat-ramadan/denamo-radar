import type { Permission } from '@/modules/auth/enums/Permission';
import type { UserRole } from '@/modules/auth/enums/UserRole';

export type AdminUser = {
    id: string;
    name: string | null;
    email: string;
    role: UserRole;
    permissions: Permission[];
    isVerified: boolean;
    isActive: boolean;
    emailVerifiedAt: string | null;
    createdAt: string;
    updatedAt: string;
    department: {
        id: string;
        name: string;
        hod: {
            id: string;
            name: string | null;
            email: string;
        } | null;
    };
    headedDepartments: {
        id: string;
        name: string;
    }[];
};

export type QueryUsersParams = {
    search?: string;
    departmentId?: string;
    role?: UserRole;
    isActive?: boolean;
};

export type UpdateUserBody = {
    name?: string;
    role?: UserRole;
    departmentId?: string;
};

export type AdminDepartment = {
    id: string;
    name: string;
    hodId: string | null;
    hod: {
        id: string;
        name: string | null;
        email: string;
        role: UserRole;
    } | null;
    _count: {
        users: number;
    };
    createdAt: string;
    updatedAt: string;
};

export type CreateDepartmentBody = {
    name: string;
    hodId?: string;
};

export type UpdateDepartmentBody = {
    name?: string;
    hodId?: string | null;
};

export type RoleWithPermissions = {
    role: UserRole;
    label: string;
    responsibility: string;
    permissions: Permission[];
};

export type PermissionCatalogItem = {
    id: string;
    key: Permission;
    description: string | null;
    createdAt: string;
};
