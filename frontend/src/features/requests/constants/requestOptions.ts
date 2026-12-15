import type { LucideIcon } from 'lucide-react';
import { Bug, Sparkles } from 'lucide-react';

import type { Tone } from '@/components/types/Tone';
import type { FilterSelectOption } from '@/components/ui/FilterSelect';

import type {
    BusinessImpact,
    RequestPriority,
    RequestStatus,
    RequestType,
    TechnicalSeverity,
} from '../types/Request';

export const requestTypeOptions: Record<
    RequestType,
    { label: string; formLabel: string; description: string; icon: LucideIcon; tone: Tone }
> = {
    DEFECT: {
        label: 'Defect',
        formLabel: 'Report a defect',
        description: 'Something in Gear is broken or not working as expected.',
        icon: Bug,
        tone: 'red',
    },
    FEATURE: {
        label: 'Feature',
        formLabel: 'New feature or enhancement',
        description: 'Request new functionality or an improvement to an existing process.',
        icon: Sparkles,
        tone: 'violet',
    },
};

export const requestStatusOptions: Record<RequestStatus, { label: string; tone: Tone }> = {
    DRAFT: { label: 'Draft', tone: 'neutral' },
    PENDING_HOD_APPROVAL: { label: 'Pending HOD Approval', tone: 'amber' },
    PENDING_TECH_REVIEW: { label: 'Pending Tech Review', tone: 'orange' },
    PENDING_PRODUCT_TRIAGE: { label: 'Pending Product Triage', tone: 'orange' },
    UNDER_ASSESSMENT: { label: 'Under Assessment', tone: 'violet' },
    ASSESSED: { label: 'Assessed', tone: 'sky' },
    APPROVED_FOR_PLANNING: { label: 'Approved for Planning', tone: 'sky' },
    PLANNED: { label: 'Planned', tone: 'blue' },
    IN_PROGRESS: { label: 'In Progress', tone: 'blue' },
    IN_QA: { label: 'Testing', tone: 'violet' },
    PENDING_UAT: { label: 'Pending UAT', tone: 'amber' },
    READY_FOR_RELEASE: { label: 'Ready for Release', tone: 'sky' },
    PENDING_RELEASE_APPROVAL: { label: 'Pending Release Approval', tone: 'amber' },
    RELEASED: { label: 'Released', tone: 'green' },
    CLOSED: { label: 'Closed', tone: 'green' },
    HOD_REJECTED: { label: 'HOD Rejection', tone: 'red' },
    FEATURE_DECLINED: { label: 'Feature Declined', tone: 'red' },
    DEFECT_DECLINED: { label: 'Defect Declined', tone: 'red' },
    DEFERRED: { label: 'Deferred', tone: 'neutral' },
};

export const businessImpactOptions: Record<
    BusinessImpact,
    { label: string; description: string; tone: Tone; level: number }
> = {
    CRITICAL: { label: 'Critical', description: 'Critical — operations blocked.', tone: 'red', level: 4 },
    HIGH: { label: 'High', description: 'High — major disruption.', tone: 'orange', level: 3 },
    MEDIUM: { label: 'Medium', description: 'Medium — partial impact/workaround.', tone: 'amber', level: 2 },
    LOW: { label: 'Low', description: 'Low — minor issue/improvement', tone: 'neutral', level: 1 },
};

export const technicalSeverityOptions: Record<TechnicalSeverity, { label: string; tone: Tone; level: number }> = {
    CRITICAL: { label: 'Critical', tone: 'red', level: 4 },
    HIGH: { label: 'High', tone: 'orange', level: 3 },
    MEDIUM: { label: 'Medium', tone: 'amber', level: 2 },
    LOW: { label: 'Low', tone: 'neutral', level: 1 },
};

export const requestPriorityOptions: Record<RequestPriority, { label: string; tone: Tone; level: number }> = {
    CRITICAL: { label: 'Critical', tone: 'red', level: 4 },
    HIGH: { label: 'High', tone: 'orange', level: 3 },
    MEDIUM: { label: 'Medium', tone: 'amber', level: 2 },
    LOW: { label: 'Low', tone: 'neutral', level: 1 },
};

/** Statuses in which the requester can still edit the request. */
export const editableStatuses: RequestStatus[] = ['DRAFT', 'PENDING_HOD_APPROVAL'];

export const perPageOptions = [10, 20, 50];

export function toFilterOptions<T extends string>(record: Record<T, { label: string }>): FilterSelectOption<T>[] {
    return (Object.keys(record) as T[]).map((value) => ({ value, label: record[value].label }));
}
