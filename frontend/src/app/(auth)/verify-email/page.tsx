import type { JSX } from 'react';

import VerifyEmailPage from '@/modules/auth/pages/VerifyEmailPage';
import { verifyEmailMetadata } from '@/modules/auth/meta/verifyEmail';

export const metadata = verifyEmailMetadata;

export default function Page(): JSX.Element {
    return <VerifyEmailPage />;
}
