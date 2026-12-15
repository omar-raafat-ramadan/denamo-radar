import type { JSX } from 'react';

import LoginPage from '@/modules/auth/pages/LoginPage';
import { loginMetadata } from '@/modules/auth/meta/login';

export const metadata = loginMetadata;

export default function Page(): JSX.Element {
    return <LoginPage />;
}
