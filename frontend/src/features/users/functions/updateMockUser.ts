import { mockLatencyMs } from '@/core/mock/mockLatencyMs';
import { findMockDepartment, setMockDepartmentHods } from '@/features/departments/functions/mockDepartmentStore';

import { userNameMaxLength, userNameMinLength, userRoles } from '../constants/userOptions';
import type { UpdateUserRequestBody, User } from '../types/User';

import { findMockUser, replaceMockUser } from './mockUserStore';

/** Updates a user and the departments they head. Mirrors the API's validation. */
export async function updateMockUser(id: string, { payload }: { payload: UpdateUserRequestBody }): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, mockLatencyMs));

    const existing = findMockUser(id);
    if (!existing) throw new Error('User not found.');

    const name = payload.name.trim();
    if (name.length < userNameMinLength || name.length > userNameMaxLength) {
        throw new Error(`The name must be ${userNameMinLength}–${userNameMaxLength} characters.`);
    }
    if (!userRoles.includes(payload.role)) throw new Error('Choose a valid role.');
    if (!findMockDepartment(payload.departmentId)) throw new Error('The selected department was not found.');

    const unknownDepartment = payload.hodDepartmentIds.find((departmentId) => !findMockDepartment(departmentId));
    if (unknownDepartment) throw new Error('One of the departments to head was not found.');
    if (payload.hodDepartmentIds.length > 0 && !existing.isActive) throw new Error('An inactive user can’t be a head of department.');

    const user: User = { ...existing, name, role: payload.role, departmentId: payload.departmentId };
    replaceMockUser(user);
    setMockDepartmentHods(id, payload.hodDepartmentIds);
    return user;
}
