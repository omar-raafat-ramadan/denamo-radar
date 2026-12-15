import type { LucideIcon } from 'lucide-react';
import { Bug, Lightbulb, UserCheck } from 'lucide-react';

import type { Tone } from '@/components/types/Tone';

import type { ReasonType } from '../types/Reason';

export const reasonTypeOptions: Record<ReasonType, { label: string; owner: string; usedWhen: string; tone: Tone; icon: LucideIcon }> = {
    hod_rejection: {
        label: 'HOD rejection',
        owner: 'Department HOD',
        usedWhen: 'A department HOD rejects a request in the approval queue.',
        tone: 'orange',
        icon: UserCheck,
    },
    feature_decline: {
        label: 'Feature decline',
        owner: 'Product Manager',
        usedWhen: 'The Product Manager declines a request during triage.',
        tone: 'amber',
        icon: Lightbulb,
    },
    defect_decline: {
        label: 'Defect decline',
        owner: 'QA',
        usedWhen: 'QA declines a defect that was reported against a delivered request.',
        tone: 'violet',
        icon: Bug,
    },
};

export const reasonTypes = Object.keys(reasonTypeOptions) as ReasonType[];

export const reasonLabelMinLength = 2;
export const reasonLabelMaxLength = 200;
