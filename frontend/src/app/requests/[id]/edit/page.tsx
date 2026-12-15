import type { JSX } from 'react';

import EditRequestForm from '@/features/requests/components/form/EditRequestForm';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';
import DefaultLayout from '@/layouts/DefaultLayout';

export default async function EditRequestPage({ params }: PageProps<'/requests/[id]/edit'>): Promise<JSX.Element> {
    const { id } = await params;

    return (
        <DefaultLayout
            breadcrumbItems={[
                { id: 'requests', title: 'My Requests', link: '/' },
                { id: 'details', title: 'Request details', link: requestsRoutes.pages.details(id) },
                { id: 'edit', title: 'Edit' },
            ]}
        >
            <EditRequestForm id={id} />
        </DefaultLayout>
    );
}
