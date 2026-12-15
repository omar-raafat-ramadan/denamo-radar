import type { JSX } from 'react';

import IconLabel from '@/components/ui/IconLabel';
import LevelBadge from '@/components/ui/LevelBadge';
import StatusBadge from '@/components/ui/StatusBadge';

import {
    businessImpactOptions,
    requestPriorityOptions,
    requestStatusOptions,
    requestTypeOptions,
    technicalSeverityOptions,
} from '../constants/requestOptions';
import type {
    BusinessImpact,
    RequestPriority,
    RequestStatus,
    RequestType,
    TechnicalSeverity,
} from '../types/Request';

export function RequestStatusBadge({ status }: { status: RequestStatus }): JSX.Element {
    const opt = requestStatusOptions[status] ?? { label: status.replace(/_/g, ' '), tone: 'neutral' as const };
    return <StatusBadge tone={opt.tone}>{opt.label}</StatusBadge>;
}

export function BusinessImpactBadge({ impact }: { impact: BusinessImpact | null | undefined }): JSX.Element {
    if (!impact) return <span className="text-xs text-muted-foreground">—</span>;
    const { label, tone, level } = businessImpactOptions[impact];
    return (
        <LevelBadge tone={tone} level={level}>
            {label}
        </LevelBadge>
    );
}

export function TechnicalSeverityBadge({ severity }: { severity: TechnicalSeverity | null | undefined }): JSX.Element {
    if (!severity) return <span className="text-xs text-muted-foreground">—</span>;
    const { label, tone, level } = technicalSeverityOptions[severity];
    return (
        <LevelBadge tone={tone} level={level}>
            {label}
        </LevelBadge>
    );
}

export function RequestPriorityBadge({ priority }: { priority: RequestPriority | null | undefined }): JSX.Element {
    if (!priority) return <span className="text-xs text-muted-foreground">—</span>;
    const { label, tone, level } = requestPriorityOptions[priority];
    return (
        <LevelBadge tone={tone} level={level}>
            {label}
        </LevelBadge>
    );
}

export function RequestTypeLabel({ type }: { type: RequestType }): JSX.Element {
    const { label, icon, tone } = requestTypeOptions[type];
    return (
        <IconLabel icon={icon} tone={tone}>
            {label}
        </IconLabel>
    );
}
