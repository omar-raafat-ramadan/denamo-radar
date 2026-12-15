'use client';

import type { Permission } from '../enums/Permission';
import type { UserRole } from '../enums/UserRole';
import {
    hasAllPermissions as checkAll,
    hasAnyPermission as checkAny,
    hasPermission as checkOne,
    hasRole as checkRole,
} from '../utils/permissions';
import useAuth from './useAuth';

export default function usePermission() {
    const { user } = useAuth();

    return {
        user,
        hasPermission: (permission: Permission) => checkOne(user, permission),
        hasAnyPermission: (permissions: Permission[]) => checkAny(user, permissions),
        hasAllPermissions: (permissions: Permission[]) => checkAll(user, permissions),
        hasRole: (role: UserRole) => checkRole(user, role),
    };
}
