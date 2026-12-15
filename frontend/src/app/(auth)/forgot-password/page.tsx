import type { JSX } from 'react';

import { forgotPasswordMetadata } from '@/modules/auth/meta/forgotPassword';
import ForgotPasswordPage from '@/modules/auth/pages/ForgotPasswordPage';

export const metadata = forgotPasswordMetadata;

export default function Page(): JSX.Element {
    return <ForgotPasswordPage />;
}
