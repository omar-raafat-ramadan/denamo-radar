'use client';

import type { JSX } from 'react';

import { Check, X } from 'lucide-react';

import VStack from '@/components/layout/VStack';
import Text from '@/components/ui/Text';
import { cn } from '@/lib/utils';

import type { PasswordRequirementState } from '../types/auth';

type PasswordRequirementsProps = {
    state: PasswordRequirementState;
    title: string;
    labels: {
        minLength: string;
        uppercase: string;
        lowercase: string;
        number: string;
        special: string;
    };
};

type RequirementItem = {
    key: keyof PasswordRequirementState;
    label: string;
    met: boolean;
};

export default function PasswordRequirements({ state, title, labels }: PasswordRequirementsProps): JSX.Element {
    const items: RequirementItem[] = [
        { key: 'minLength', label: labels.minLength, met: state.minLength },
        { key: 'hasUppercase', label: labels.uppercase, met: state.hasUppercase },
        { key: 'hasLowercase', label: labels.lowercase, met: state.hasLowercase },
        { key: 'hasNumber', label: labels.number, met: state.hasNumber },
        { key: 'hasSpecial', label: labels.special, met: state.hasSpecial },
    ];

    return (
        <VStack gap={2} className="w-full rounded-lg border border-border/60 bg-muted/30 p-3">
            <Text className="text-sm font-medium">{title}</Text>
            <ul className="space-y-1.5">
                {items.map((item) => (
                    <li key={item.key} className="flex items-center gap-2 text-sm">
                        {item.met ? (
                            <Check className="size-3.5 text-emerald-600" aria-hidden />
                        ) : (
                            <X className="size-3.5 text-muted-foreground" aria-hidden />
                        )}
                        <span className={cn(item.met ? 'text-foreground' : 'text-muted-foreground')}>{item.label}</span>
                    </li>
                ))}
            </ul>
        </VStack>
    );
}
