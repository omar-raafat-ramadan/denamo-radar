'use client';

import type { JSX } from 'react';

import { Mail } from 'lucide-react';

import VStack from '@/components/layout/VStack';
import { Button } from '@/components/ui/Button';
import Text from '@/components/ui/Text';

type CheckEmailProps = {
    email: string;
    description: string;
    instructions: string;
    backToLoginLabel: string;
    onBackToLogin: () => void;
};

export default function CheckEmail({
    email,
    description,
    instructions,
    backToLoginLabel,
    onBackToLogin,
}: CheckEmailProps): JSX.Element {
    return (
        <VStack gap={5} className="w-full" alignItems="center">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="size-6" />
            </div>
            <VStack gap={2} className="w-full text-center">
                <Text className="text-sm text-muted-foreground">{description}</Text>
                {email ? <Text className="font-medium break-all">{email}</Text> : null}
                <Text className="text-sm text-muted-foreground text-pretty">{instructions}</Text>
            </VStack>
            <VStack gap={2.5} className="w-full">
                <Button
                    type="button"
                    variant="outline"
                    className="h-11 w-full rounded-xl border-slate-200 font-medium text-[#0a2351] hover:border-blue-300 hover:bg-blue-50/60"
                    onClick={onBackToLogin}
                >
                    {backToLoginLabel}
                </Button>
            </VStack>
        </VStack>
    );
}
