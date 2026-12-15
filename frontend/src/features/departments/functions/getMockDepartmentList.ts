import { findMockUser, getMockUsers } from '@/features/users/functions/mockUserStore';

import type { DepartmentListItem } from '../types/Department';

import { getMockDepartments } from './mockDepartmentStore';

export function getMockDepartmentList(): DepartmentListItem[] {
    const users = getMockUsers();

    return getMockDepartments()
        .map((department) => {
            const hod = department.hodId ? findMockUser(department.hodId) : undefined;
            return {
                ...department,
                hod: hod ? { id: hod.id, name: hod.name } : null,
                memberCount: users.filter((user) => user.departmentId === department.id).length,
            };
        })
        .sort((a, b) => a.name.localeCompare(b.name));
}
