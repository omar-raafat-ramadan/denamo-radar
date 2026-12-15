import type { JSX, ReactNode } from 'react';

import GuestGuard from '@/modules/auth/routes/GuestGuard';

export default function AuthGroupLayout({ children }: { children: ReactNode }): JSX.Element {
    return <GuestGuard>{children}</GuestGuard>;
}
