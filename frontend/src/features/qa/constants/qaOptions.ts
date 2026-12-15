import type { WorkflowOption } from '@/features/requests/types/WorkflowStage';

export const testEnvironmentOptions: WorkflowOption[] = [
    { id: 'qa', label: 'QA environment' },
    { id: 'staging', label: 'Staging' },
    { id: 'pre_production', label: 'Pre-production' },
];

export const qaDeclineReasons: WorkflowOption[] = [
    { id: 'not_a_defect', label: 'Working as designed' },
    { id: 'cannot_reproduce', label: 'Cannot be reproduced' },
    { id: 'duplicate', label: 'Duplicate of another defect' },
    { id: 'wont_fix', label: "Won't fix" },
];

/** Used when the readiness stage didn't record any acceptance criteria for a request. */
export const fallbackAcceptanceCriteria = [
    'The reported behavior is fixed or delivered as described',
    'No regression in related screens',
    'Data is saved and shown correctly',
];
