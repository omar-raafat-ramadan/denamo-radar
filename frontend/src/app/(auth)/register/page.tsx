import type { JSX } from 'react';

import RegisterPage from '@/modules/auth/pages/RegisterPage';
import { registerMetadata } from '@/modules/auth/meta/register';

export const metadata = registerMetadata;

export default function Page(): JSX.Element {
    return <RegisterPage />;
}
