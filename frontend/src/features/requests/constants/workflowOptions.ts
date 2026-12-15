import { gearModuleOptions } from '@/features/requests/constants/requestOptions';

import type { WorkflowChoice, WorkflowOption } from '../types/WorkflowStage';

// Options used by more than one role. Role-specific options live in their own feature.

export const yesNoChoices: WorkflowChoice[] = [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' },
];

export const gearModuleSelectOptions: WorkflowOption[] = Object.entries(gearModuleOptions).map(([id, { label }]) => ({ id, label }));

export const sprintOptions: WorkflowOption[] = [
    { id: 'sprint_24', label: 'Sprint 24 · current' },
    { id: 'sprint_25', label: 'Sprint 25' },
    { id: 'sprint_26', label: 'Sprint 26' },
    { id: 'sprint_27', label: 'Sprint 27' },
];
