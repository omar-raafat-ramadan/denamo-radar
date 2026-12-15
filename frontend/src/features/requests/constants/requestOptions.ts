import type { LucideIcon } from 'lucide-react';
import { Bug, CircleCheckBig, Clock3, Inbox, Loader, Sparkles } from 'lucide-react';

import type { FilterSelectOption } from '@/components/ui/FilterSelect';
import type { Tone } from '@/components/types/Tone';

import type { BusinessImpact, GearModule, RequestStatus, RequestType } from '../types/Request';
import type { RequestScope, StatusGroup } from '../types/RequestsResponse';

export const requestTypeOptions: Record<RequestType, { label: string; formLabel: string; description: string; icon: LucideIcon; tone: Tone }> = {
    defect: {
        label: 'Defect',
        formLabel: 'Report a defect',
        description: 'Something in Gear is broken or not working as expected.',
        icon: Bug,
        tone: 'red',
    },
    enhancement: {
        label: 'Enhancement',
        formLabel: 'New feature or enhancement',
        description: 'Request new functionality or an improvement to an existing process.',
        icon: Sparkles,
        tone: 'violet',
    },
};

export const requestStatusOptions: Record<RequestStatus, { label: string; tone: Tone; group: Exclude<StatusGroup, 'all'> | null }> = {
    draft: { label: 'Draft', tone: 'neutral', group: null },
    pending_hod_approval: { label: 'Pending HOD Approval', tone: 'amber', group: 'pending' },
    pending_tech_review: { label: 'Pending Tech Review', tone: 'orange', group: 'pending' },
    under_assessment: { label: 'Under Assessment', tone: 'orange', group: 'pending' },
    declined: { label: 'Declined', tone: 'red', group: 'closed' },
    deferred: { label: 'Deferred', tone: 'neutral', group: 'pending' },
    planned: { label: 'Planned', tone: 'sky', group: 'in_progress' },
    ready_for_dev: { label: 'Ready for Development', tone: 'sky', group: 'in_progress' },
    in_progress: { label: 'In Progress', tone: 'blue', group: 'in_progress' },
    testing: { label: 'Testing', tone: 'violet', group: 'in_progress' },
    pending_uat: { label: 'Pending UAT', tone: 'violet', group: 'in_progress' },
    ready_for_release: { label: 'Ready for Release', tone: 'green', group: 'in_progress' },
    released: { label: 'Released', tone: 'green', group: 'in_progress' },
    rejected: { label: 'Rejected', tone: 'red', group: 'closed' },
    hod_rejected: { label: 'HOD Rejection', tone: 'red', group: 'closed' },
    closed: { label: 'Closed', tone: 'green', group: 'closed' },
};

export const gearModuleOptions: Record<GearModule, { label: string }> = {
    sales_customers: { label: 'Sales & Customers' },
    purchasing_suppliers: { label: 'Purchasing & Suppliers' },
    inventory_warehousing: { label: 'Inventory & Warehousing' },
    logistics_dispatching: { label: 'Logistics & Dispatching' },
    catalog_master_data: { label: 'Catalog & Master Data' },
    worker_app: { label: 'Worker App' },
    courier_app: { label: 'Courier App' },
    other: { label: 'Other' },
};

export const businessImpactOptions: Record<BusinessImpact, { label: string; tone: Tone; level: number }> = {
    critical: { label: 'Critical', tone: 'red', level: 4 },
    high: { label: 'High', tone: 'orange', level: 3 },
    medium: { label: 'Medium', tone: 'amber', level: 2 },
    low: { label: 'Low', tone: 'neutral', level: 1 },
};

export const statusGroupOptions: Record<StatusGroup, { label: string; hint: string; icon: LucideIcon; tone: Tone }> = {
    all: { label: 'Total Requests', hint: 'All time', icon: Inbox, tone: 'blue' },
    pending: { label: 'Pending Approval', hint: 'Awaiting a decision', icon: Clock3, tone: 'amber' },
    in_progress: { label: 'In Progress', hint: 'Being worked on', icon: Loader, tone: 'violet' },
    closed: { label: 'Closed', hint: 'Resolved or rejected', icon: CircleCheckBig, tone: 'green' },
};

export const requestScopeOptions: { value: RequestScope; label: string }[] = [
    { value: 'mine', label: 'My requests' },
    { value: 'team', label: 'Team requests' },
];

/** Statuses in which the requester can still edit the request. */
export const editableStatuses: RequestStatus[] = ['draft', 'pending_hod_approval'];

export const hodRejectionReasons: { id: string; label: string }[] = [
    { id: 'not_priority', label: 'Not a priority this quarter' },
    { id: 'duplicate', label: 'Duplicate of an existing request' },
    { id: 'out_of_scope', label: 'Out of scope for Gear' },
    { id: 'needs_information', label: 'Needs more information' },
    { id: 'other', label: 'Other (see comments)' },
  ];

export const perPageOptions = [10, 20, 50];

export function toFilterOptions<T extends string>(record: Record<T, { label: string }>): FilterSelectOption<T>[] {
    return (Object.keys(record) as T[]).map((value) => ({ value, label: record[value].label }));
}
