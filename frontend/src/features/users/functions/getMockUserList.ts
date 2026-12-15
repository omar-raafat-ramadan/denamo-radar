import { getMockDepartments } from '@/features/departments/functions/mockDepartmentStore';

import type { UserListItem } from '../types/User';

import { getMockUsers } from './mockUserStore';

export function getMockUserList(): UserListItem[] {
    const departments = getMockDepartments();

    return getMockUsers()
        .map((user) => {
            const department = departments.find((item) => item.id === user.departmentId);
            return {
                ...user,
                department: { id: user.departmentId, name: department?.name ?? 'Unknown department' },
                headOf: departments.filter((item) => item.hodId === user.id).map((item) => ({ id: item.id, name: item.name })),
            };
        })
        .sort((a, b) => a.name.localeCompare(b.name));
}
