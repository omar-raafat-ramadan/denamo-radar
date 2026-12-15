import type { JSX, ReactNode } from 'react';

import AuthGuard from '@/modules/auth/routes/AuthGuard';

export default function ProtectedLayout({ children }: { children: ReactNode }): JSX.Element {
    return <AuthGuard>{children}</AuthGuard>;
}
