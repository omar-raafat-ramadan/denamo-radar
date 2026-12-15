import { mockLatencyMs } from '@/core/mock/mockLatencyMs';
import { findMockUser } from '@/features/users/functions/mockUserStore';

import { departmentNameMaxLength, departmentNameMinLength } from '../constants/mockDepartments';
import type { Department, DepartmentRequestBody } from '../types/Department';

import { findMockDepartment, getMockDepartments, nextMockDepartmentId, upsertMockDepartment } from './mockDepartmentStore';

/** Creates a department when `id` is null, otherwise updates it. Mirrors the API's validation. */
export async function saveMockDepartment(id: string | null, { payload }: { payload: DepartmentRequestBody }): Promise<Department> {
    await new Promise((resolve) => setTimeout(resolve, mockLatencyMs));

    const name = payload.name.trim();
    if (name.length < departmentNameMinLength || name.length > departmentNameMaxLength) {
        throw new Error(`The name must be ${departmentNameMinLength}–${departmentNameMaxLength} characters.`);
    }

    const isTaken = getMockDepartments().some((department) => department.id !== id && department.name.toLowerCase() === name.toLowerCase());
    if (isTaken) throw new Error('A department with this name already exists.');

    if (payload.hodId) {
        const hod = findMockUser(payload.hodId);
        if (!hod) throw new Error('The selected HOD was not found.');
        if (!hod.isActive) throw new Error('An inactive user can’t be a head of department.');
    }

    const existing = id ? findMockDepartment(id) : undefined;
    if (id && !existing) throw new Error('Department not found.');

    const department: Department = { id: existing?.id ?? nextMockDepartmentId(), name, hodId: payload.hodId, updatedAt: new Date().toISOString() };
    upsertMockDepartment(department);
    return department;
}
