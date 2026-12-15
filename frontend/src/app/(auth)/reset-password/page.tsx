import type { JSX } from 'react';

import { resetPasswordMetadata } from '@/modules/auth/meta/resetPassword';
import ResetPasswordPage from '@/modules/auth/pages/ResetPasswordPage';

export const metadata = resetPasswordMetadata;

export default function Page(): JSX.Element {
    return <ResetPasswordPage />;
}
