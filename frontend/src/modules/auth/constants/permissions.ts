import { Permission } from '../enums/Permission';
import { UserRole } from '../enums/UserRole';

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
    [UserRole.ADMIN]: Object.values(Permission),
    [UserRole.REQUESTER]: [
        Permission.DEPARTMENTS_READ,
        Permission.REQUESTS_CREATE,
        Permission.REQUESTS_READ_OWN,
    ],
    [UserRole.DEPARTMENT_HOD]: [
        Permission.DEPARTMENTS_READ,
        Permission.REQUESTS_CREATE,
        Permission.REQUESTS_READ_OWN,
        Permission.REQUESTS_READ_DEPARTMENT,
        Permission.REQUESTS_APPROVE_BUSINESS,
    ],
    [UserRole.PRODUCT_OWNER]: [
        Permission.DEPARTMENTS_READ,
        Permission.REQUESTS_READ_ALL,
        Permission.REQUESTS_TRIAGE_PRODUCT,
    ],
    [UserRole.ENGINEERING_MANAGER]: [
        Permission.DEPARTMENTS_READ,
        Permission.REQUESTS_READ_ALL,
        Permission.REQUESTS_ASSESS_TECHNICAL,
    ],
    [UserRole.TECH_HOD]: [
        Permission.DEPARTMENTS_READ,
        Permission.REQUESTS_READ_ALL,
        Permission.REQUESTS_APPROVE_RELEASE,
    ],
    [UserRole.DEVELOPER]: [
        Permission.DEPARTMENTS_READ,
        Permission.REQUESTS_READ_ALL,
        Permission.REQUESTS_IMPLEMENT,
    ],
    [UserRole.QA_ENGINEER]: [
        Permission.DEPARTMENTS_READ,
        Permission.REQUESTS_READ_ALL,
        Permission.REQUESTS_TEST,
    ],
    [UserRole.HOD_DELEGATE]: [
        Permission.DEPARTMENTS_READ,
        Permission.REQUESTS_READ_DEPARTMENT,
        Permission.REQUESTS_UAT,
    ],
};

export function getPermissionsForRole(role: UserRole): Permission[] {
    return [...(ROLE_PERMISSIONS[role] ?? [])];
}
