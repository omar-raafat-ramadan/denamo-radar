import type { JSX } from 'react';

import IconLabel from '@/components/ui/IconLabel';
import LevelBadge from '@/components/ui/LevelBadge';
import StatusBadge from '@/components/ui/StatusBadge';

import { businessImpactOptions, requestStatusOptions, requestTypeOptions } from '../constants/requestOptions';
import type { BusinessImpact, RequestStatus, RequestType } from '../types/Request';

export function RequestStatusBadge({ status }: { status: RequestStatus }): JSX.Element {
    const { label, tone } = requestStatusOptions[status];
    return <StatusBadge tone={tone}>{label}</StatusBadge>;
}

export function BusinessImpactBadge({ impact }: { impact: BusinessImpact }): JSX.Element {
    const { label, tone, level } = businessImpactOptions[impact];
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
