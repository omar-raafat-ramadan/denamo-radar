'use client';

import type { JSX, ReactNode } from 'react';

import Spinner from '@/components/ui/Spinner';
import Text from '@/components/ui/Text';

import useAuthGuard from '../hooks/useAuthGuard';
import useAuthLocale from '../hooks/useAuthLocale';

type AuthGuardProps = {
    children: ReactNode;
};

export default function AuthGuard({ children }: AuthGuardProps): JSX.Element {
    const { canRender, isChecking } = useAuthGuard();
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
