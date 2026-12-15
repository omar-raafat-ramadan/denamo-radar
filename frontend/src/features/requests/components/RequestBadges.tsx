'use client';

import type { JSX } from 'react';

import IconLabel from '@/components/ui/IconLabel';
import LevelBadge from '@/components/ui/LevelBadge';
import StatusBadge from '@/components/ui/StatusBadge';
import { useLocale } from '@/i18n/LocaleProvider';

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
    const { t } = useLocale();
    const opt = requestStatusOptions[status] ?? { label: status.replace(/_/g, ' '), tone: 'neutral' as const };
    const label = t.statuses[status] ?? opt.label;
    return <StatusBadge tone={opt.tone}>{label}</StatusBadge>;
}

export function BusinessImpactBadge({ impact }: { impact: BusinessImpact | null | undefined }): JSX.Element {
    const { t } = useLocale();
    if (!impact) return <span className="text-xs text-muted-foreground">—</span>;
    const { tone, level } = businessImpactOptions[impact];
    return (
        <LevelBadge tone={tone} level={level}>
            {t.impactsShort[impact]}
        </LevelBadge>
    );
}

export function TechnicalSeverityBadge({ severity }: { severity: TechnicalSeverity | null | undefined }): JSX.Element {
    const { t } = useLocale();
    if (!severity) return <span className="text-xs text-muted-foreground">—</span>;
    const { tone, level } = technicalSeverityOptions[severity];
    return (
        <LevelBadge tone={tone} level={level}>
            {t.impactsShort[severity]}
        </LevelBadge>
    );
}

export function RequestPriorityBadge({ priority }: { priority: RequestPriority | null | undefined }): JSX.Element {
    const { t } = useLocale();
    if (!priority) return <span className="text-xs text-muted-foreground">—</span>;
    const { tone, level } = requestPriorityOptions[priority];
    return (
        <LevelBadge tone={tone} level={level}>
            {t.impactsShort[priority]}
        </LevelBadge>
    );
}

export function RequestTypeLabel({ type }: { type: RequestType }): JSX.Element {
    const { t } = useLocale();
    const { icon, tone } = requestTypeOptions[type];
    return (
        <IconLabel icon={icon} tone={tone}>
            {t.types[type].label}
        </IconLabel>
    );
}
