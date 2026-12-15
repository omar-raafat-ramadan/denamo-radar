import type { JSX } from 'react';

import ApprovalsQueue from '@/features/requests/components/approvals/ApprovalsQueue';
import DefaultLayout from '@/layouts/DefaultLayout';

export default function ApprovalsPage(): JSX.Element {
    return (
        <DefaultLayout breadcrumbItems={[{ id: 'approvals', title: 'Approvals' }]}>
            <ApprovalsQueue />
        </DefaultLayout>
    );
}
