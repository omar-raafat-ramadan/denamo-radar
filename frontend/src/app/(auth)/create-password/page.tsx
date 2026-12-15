import type { JSX } from 'react';

import CreatePasswordPage from '@/modules/auth/pages/CreatePasswordPage';
import { createPasswordMetadata } from '@/modules/auth/meta/createPassword';

export const metadata = createPasswordMetadata;

export default function Page(): JSX.Element {
    return <CreatePasswordPage />;
}
