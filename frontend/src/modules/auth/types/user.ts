import type { Permission } from '../enums/Permission';
import type { UserRole } from '../enums/UserRole';
import type { DepartmentHod } from './department';

export type UserDepartment = {
    id: string;
    name: string;
};

export type User = {
    id: string;
    name: string | null;
    email: string;
    role: UserRole;
    permissions: Permission[];
    isVerified: boolean;
    isActive: boolean;
    department: UserDepartment;
    approvingHod: DepartmentHod | null;
    /** Convenience aliases / optional metadata */
    departmentId: string;
    approvingHodId: string | null;
    isEmailVerified: boolean;
    isPasswordCreated: boolean;
    createdAt?: string;
    updatedAt?: string;
};
