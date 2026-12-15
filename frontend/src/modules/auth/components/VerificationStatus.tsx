'use client';

import type { JSX } from 'react';

import { AlertCircle, CheckCircle2, Clock3, Link2Off, Loader2 } from 'lucide-react';

import VStack from '@/components/layout/VStack';
import Text from '@/components/ui/Text';

import type { VerificationStatus as VerificationStatusType } from '../types/auth';

type VerificationStatusProps = {
    status: VerificationStatusType;
    message: string;
};

function StatusIcon({ status }: { status: VerificationStatusType }): JSX.Element {
    switch (status) {
        case 'success':
            return <CheckCircle2 className="size-8 text-emerald-600" />;
        case 'expired':
            return <Clock3 className="size-8 text-amber-600" />;
        case 'already_used':
            return <Link2Off className="size-8 text-amber-600" />;
        case 'invalid':
        case 'error':
            return <AlertCircle className="size-8 text-destructive" />;
        case 'verifying':
        default:
            return <Loader2 className="size-8 animate-spin text-primary" />;
    }
}

export default function VerificationStatus({ status, message }: VerificationStatusProps): JSX.Element {
    return (
        <VStack gap={4} alignItems="center" className="w-full py-4 text-center">
            <StatusIcon status={status} />
            <Text className="text-sm text-pretty text-muted-foreground">{message}</Text>
        </VStack>
    );
}
