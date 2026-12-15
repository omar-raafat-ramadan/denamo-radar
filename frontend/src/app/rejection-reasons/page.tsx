import type { JSX } from 'react';

import RejectionReasons from '@/features/rejection_reasons/components/RejectionReasons';
import DefaultLayout from '@/layouts/DefaultLayout';

export default function RejectionReasonsPage(): JSX.Element {
    return (
        <DefaultLayout breadcrumbItems={[{ id: 'rejection-reasons', title: 'Rejection Reasons' }]}>
            <RejectionReasons />
        </DefaultLayout>
    );
}
