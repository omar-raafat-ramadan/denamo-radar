import { describe, expect, test } from 'bun:test';

import { getPermissionsForRole } from '../constants/permissions';
import { Permission } from '../enums/Permission';
import { UserRole } from '../enums/UserRole';
import {
    hasAllPermissions,
    hasAnyPermission,
    hasPermission,
    hasRole,
} from '../utils/permissions';
import type { User } from '../types/user';

function makeUser(role: UserRole): User {
    return {
        id: 'u1',
        name: 'Employee',
        email: 'employee@yourparts.com',
        department: { id: 'dept-it', name: 'Information Technology' },
        approvingHod: { id: 'user-hod-it', email: 'hod.it@yourparts.com' },
        departmentId: 'dept-it',
        approvingHodId: 'user-hod-it',
        role,
        permissions: getPermissionsForRole(role),
        isVerified: true,
        isEmailVerified: true,
        isPasswordCreated: true,
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
}

describe('permission helpers', () => {
    test('maps roles to backend permissions', () => {
        expect(getPermissionsForRole(UserRole.REQUESTER)).toContain(Permission.REQUESTS_CREATE);
        expect(getPermissionsForRole(UserRole.DEPARTMENT_HOD)).toContain(Permission.REQUESTS_APPROVE_BUSINESS);
        expect(getPermissionsForRole(UserRole.ADMIN)).toContain(Permission.USERS_MANAGE);
    });

    test('checks permission helpers against user', () => {
        const requester = makeUser(UserRole.REQUESTER);
        const hod = makeUser(UserRole.DEPARTMENT_HOD);

        expect(hasPermission(requester, Permission.REQUESTS_CREATE)).toBe(true);
        expect(hasPermission(requester, Permission.REQUESTS_APPROVE_BUSINESS)).toBe(false);
        expect(hasAnyPermission(hod, [Permission.REQUESTS_APPROVE_BUSINESS, Permission.USERS_MANAGE])).toBe(true);
        expect(hasAllPermissions(hod, [Permission.REQUESTS_CREATE, Permission.REQUESTS_APPROVE_BUSINESS])).toBe(true);
        expect(hasRole(hod, UserRole.DEPARTMENT_HOD)).toBe(true);
    });
});
