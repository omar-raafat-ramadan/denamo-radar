import type { JSX } from 'react';

import NewRequestForm from '@/features/requests/components/form/NewRequestForm';
import DefaultLayout from '@/layouts/DefaultLayout';

export default function NewRequestPage(): JSX.Element {
    return (
        <DefaultLayout
            breadcrumbItems={[
                { id: 'requests', title: 'My Requests', link: '/' },
                { id: 'new', title: 'New Request' },
            ]}
        >
            <NewRequestForm />
        </DefaultLayout>
    );
}
