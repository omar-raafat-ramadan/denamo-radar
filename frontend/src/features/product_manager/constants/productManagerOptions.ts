import type { WorkflowOption } from '@/features/requests/types/WorkflowStage';

export const assignedTeamOptions: WorkflowOption[] = [
    { id: 'sales_squad', label: 'Sales & Customers squad' },
    { id: 'supply_squad', label: 'Supply chain squad' },
    { id: 'warehouse_squad', label: 'Warehouse & Inventory squad' },
    { id: 'platform_squad', label: 'Platform & Data squad' },
    { id: 'mobile_squad', label: 'Mobile apps squad' },
];

export const triageDeclineReasons: WorkflowOption[] = [
    { id: 'invalid', label: 'Not a valid request' },
    { id: 'duplicate', label: 'Duplicate of an existing request' },
    { id: 'out_of_scope', label: 'Out of scope for Gear' },
    { id: 'insufficient_information', label: 'Not enough information' },
    { id: 'other', label: 'Other (see notes)' },
];

export const priorityOptions: WorkflowOption[] = [
    { id: 'p0', label: 'P0 – Critical' },
    { id: 'p1', label: 'P1 – High' },
    { id: 'p2', label: 'P2 – Medium' },
    { id: 'p3', label: 'P3 – Low' },
];

export const definitionOfReadyItems = [
    'Requirements are clear',
    'Acceptance criteria are defined',
    'Dependencies are identified',
    'Business expectations are confirmed',
    'Engineering can start implementation',
];
