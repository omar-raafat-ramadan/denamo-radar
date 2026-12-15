import { mockLatencyMs } from '@/core/mock/mockLatencyMs';
import { getMockDepartments } from '@/features/departments/functions/mockDepartmentStore';

import type { User, UserStatusRequestBody } from '../types/User';

import { findMockUser, replaceMockUser } from './mockUserStore';

/** Names of the departments a user is the HOD of, used to explain why they can't be deactivated. */
export function getHeadedDepartmentNames(userId: string): string[] {
    return getMockDepartments()
        .filter((department) => department.hodId === userId)
        .map((department) => department.name);
}

/** A user who is still a department's HOD can't be deactivated; another HOD has to be assigned first. */
export async function setMockUserStatus(id: string, { payload }: { payload: UserStatusRequestBody }): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, mockLatencyMs));

    const existing = findMockUser(id);
    if (!existing) throw new Error('User not found.');

    const headed = getHeadedDepartmentNames(id);
    if (!payload.isActive && headed.length > 0) {
        throw new Error(`${existing.name} is the HOD of ${headed.join(', ')}. Assign another HOD first.`);
    }

    const user: User = { ...existing, isActive: payload.isActive };
    replaceMockUser(user);
    return user;
}
