import type { Department } from '../types/Department';

// HOD ids match `mockUsers` in the users feature.
export const mockDepartments: Department[] = [
    { id: 'dept-fulfilment', name: 'Operations - Fulfilment', hodId: 'o-1', updatedAt: '2026-11-02T09:00:00Z' },
    { id: 'dept-logistics', name: 'Operations - Logistics', hodId: 'o-1', updatedAt: '2026-11-02T09:00:00Z' },
    { id: 'dept-sales', name: 'Commercial - Sales', hodId: 'u-1', updatedAt: '2026-11-04T10:30:00Z' },
    { id: 'dept-procurement', name: 'Commercial - Procurement', hodId: 'u-1', updatedAt: '2026-11-04T10:30:00Z' },
    { id: 'dept-finance', name: 'Finance', hodId: 'u-9', updatedAt: '2026-11-10T08:15:00Z' },
    { id: 'dept-mdm', name: 'Master Data Management', hodId: 'u-10', updatedAt: '2026-11-12T14:00:00Z' },
    { id: 'dept-hr', name: 'Human Resources', hodId: null, updatedAt: '2026-12-01T11:20:00Z' },
];

export const departmentNameMinLength = 2;
export const departmentNameMaxLength = 100;
