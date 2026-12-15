import type { WorkflowOption } from '@/features/requests/types/WorkflowStage';

export const reproducibilityOptions: WorkflowOption[] = [
    { id: 'reproduced', label: 'Reproduced' },
    { id: 'not_reproduced', label: 'Not reproduced' },
    { id: 'needs_investigation', label: 'Needs investigation' },
];

export const severityOptions: WorkflowOption[] = [
    { id: 'critical', label: 'Critical' },
    { id: 'high', label: 'High' },
    { id: 'medium', label: 'Medium' },
    { id: 'low', label: 'Low' },
];

export const feasibilityOptions: WorkflowOption[] = [
    { id: 'feasible', label: 'Feasible' },
    { id: 'not_feasible', label: 'Not feasible' },
    { id: 'needs_investigation', label: 'Needs investigation' },
];

export const effortUnitOptions: WorkflowOption[] = [
    { id: 'hours', label: 'Hours' },
    { id: 'days', label: 'Days' },
    { id: 'story_points', label: 'Story points' },
];

export const developerOptions: WorkflowOption[] = [
    { id: 'o-3', label: 'Youssef Tarek' },
    { id: 'dev-2', label: 'Hana Magdy' },
    { id: 'dev-3', label: 'Tamer Zaki' },
    { id: 'dev-4', label: 'Rania Fouad' },
];
