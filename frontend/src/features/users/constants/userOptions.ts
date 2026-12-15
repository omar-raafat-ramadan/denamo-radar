import type { Tone } from '@/components/types/Tone';

import type { UserRole } from '../types/User';

export const userRoleOptions: Record<UserRole, { label: string; tone: Tone }> = {
    admin: { label: 'Admin', tone: 'violet' },
    requester: { label: 'Requester', tone: 'neutral' },
    department_hod: { label: 'Department HOD', tone: 'blue' },
    hod_delegate: { label: 'HOD Delegate', tone: 'sky' },
    product_owner: { label: 'Product Owner', tone: 'amber' },
    engineering_manager: { label: 'Engineering Manager', tone: 'orange' },
    tech_hod: { label: 'Tech HOD', tone: 'blue' },
    developer: { label: 'Developer', tone: 'green' },
    qa_engineer: { label: 'QA Engineer', tone: 'violet' },
};

export const userRoles = Object.keys(userRoleOptions) as UserRole[];

export const userNameMinLength = 2;
export const userNameMaxLength = 100;

export type UserStatusFilter = 'active' | 'inactive';

export const userStatusOptions: { value: UserStatusFilter; label: string }[] = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
];
