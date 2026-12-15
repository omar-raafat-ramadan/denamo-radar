'use client';

import type { JSX, ReactNode } from 'react';

import Spinner from '@/components/ui/Spinner';
import Text from '@/components/ui/Text';

import { useGuestGuard } from '../hooks/useAuthGuard';
import useAuthLocale from '../hooks/useAuthLocale';

type GuestGuardProps = {
    children: ReactNode;
};

export default function GuestGuard({ children }: GuestGuardProps): JSX.Element {
    const { canRender, isChecking } = useGuestGuard();
    const { t } = useAuthLocale();

    if (isChecking || !canRender) {
        return (
            <div className="flex min-h-dvh w-full flex-col items-center justify-center gap-3">
                <Spinner />
                <Text className="text-sm text-muted-foreground">{t.guard.checking}</Text>
            </div>
        );
    }

    return <>{children}</>;
}
