import type { Permission } from '../enums/Permission';
import type { UserRole } from '../enums/UserRole';
import type { User } from '../types/user';

export function hasPermission(user: User | null | undefined, permission: Permission): boolean {
    if (!user) return false;
    return user.permissions.includes(permission);
}

export function hasAnyPermission(user: User | null | undefined, permissions: Permission[]): boolean {
    if (!user || permissions.length === 0) return false;
    return permissions.some((permission) => user.permissions.includes(permission));
}

export function hasAllPermissions(user: User | null | undefined, permissions: Permission[]): boolean {
    if (!user || permissions.length === 0) return false;
    return permissions.every((permission) => user.permissions.includes(permission));
}

export function hasRole(user: User | null | undefined, role: UserRole): boolean {
    if (!user) return false;
    return user.role === role;
}
