import { mockDepartments } from '../constants/mockDepartments';
import type { Department } from '../types/Department';

// In-memory departments until the API exists. Resets on reload.
const departments: Department[] = mockDepartments.map((department) => ({ ...department }));

export function getMockDepartments(): Department[] {
    return departments.map((department) => ({ ...department }));
}

export function findMockDepartment(id: string): Department | undefined {
    const department = departments.find((item) => item.id === id);
    return department ? { ...department } : undefined;
}

export function upsertMockDepartment(department: Department): void {
    const index = departments.findIndex((item) => item.id === department.id);
    if (index >= 0) departments[index] = { ...department };
    else departments.push({ ...department });
}

export function nextMockDepartmentId(): string {
    return `dept-${Date.now().toString(36)}`;
}

/** Makes `userId` the HOD of exactly `departmentIds`. A department has one HOD, so each of these takes over from its previous one. */
export function setMockDepartmentHods(userId: string, departmentIds: string[]): void {
    const now = new Date().toISOString();
    for (const department of departments) {
        const shouldHead = departmentIds.includes(department.id);
        const isHead = department.hodId === userId;
        if (shouldHead && !isHead) {
            department.hodId = userId;
            department.updatedAt = now;
        } else if (!shouldHead && isHead) {
            department.hodId = null;
            department.updatedAt = now;
        }
    }
}
