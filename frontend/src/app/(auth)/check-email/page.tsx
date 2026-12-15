import type { JSX } from 'react';

import CheckEmailPage from '@/modules/auth/pages/CheckEmailPage';
import { checkEmailMetadata } from '@/modules/auth/meta/checkEmail';

export const metadata = checkEmailMetadata;

export default function Page(): JSX.Element {
    return <CheckEmailPage />;
}
